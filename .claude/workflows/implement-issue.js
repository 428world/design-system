export const meta = {
  name: 'implement-issue',
  description: 'Take a GitHub issue from scope to pull request, with verified checks and independent scored reviews',
  phases: [
    { title: 'Scope' },
    { title: 'Plan' },
    { title: 'Implement' },
    { title: 'Checks' },
    { title: 'Review' },
    { title: 'Pull request' },
  ],
}

// Usage:
//   /implement-issue 123
//   /implement-issue {"issue": 123, "base": "main", "answers": "Use cursor pagination"}

const MIN_SCORE = 8
const MAX_CHECK_ATTEMPTS = 3 // Per review round
const MAX_REVIEW_ROUNDS = 3

const input = args !== null && typeof args === 'object' && !Array.isArray(args) ? args : { issue: args }
const issue = String(input.issue ?? '').trim().replace(/^#/, '')
if (!/^\d+$/.test(issue)) {
  return { status: 'invalid-input', message: 'Pass an issue number, for example: /implement-issue 123' }
}
const answers = input.answers ? String(input.answers) : ''
const baseHint = input.base ? `Use "${input.base}" as the base branch.` : 'Use the default branch of the repository as the base branch.'
const branch = `feat/issue-${issue}`

const strings = { type: 'array', items: { type: 'string' } }
const object = (properties) => ({ type: 'object', required: Object.keys(properties), properties })

const SCOPE = object({
  openBlockers: { ...strings, description: 'Open issues that block this one, as "<reference>: <title>"' },
  title: { type: 'string' },
  summary: { type: 'string' },
  baseBranch: { type: 'string' },
  acceptanceCriteria: strings,
  affectedFiles: strings,
  outOfScope: strings,
  blockingQuestions: { ...strings, description: 'Only questions that make it impossible to choose a sensible implementation' },
})

const PLAN = object({
  steps: strings,
  testsToAdd: strings,
  risks: strings,
  checkCommands: { ...strings, description: 'Exact commands for type checking, lint, tests and build that exist in this repository' },
})

const IMPLEMENTATION = object({
  summary: { type: 'string' },
  committed: { type: 'boolean' },
  changedExistingTests: { ...strings, description: 'Each existing test that was modified, with the reason' },
})

const CHECKS = object({
  results: {
    type: 'array',
    items: object({
      command: { type: 'string' },
      exitCode: { type: 'integer' },
      errorOutput: { type: 'string', description: 'Relevant error lines, or an empty string on success' },
    }),
  },
  workingTreeClean: { type: 'boolean' },
})

const REVIEW = object({
  score: { type: 'number', minimum: 0, maximum: 10 },
  blockers: { ...strings, description: 'Problems that must be fixed, with file and line' },
  requestedChanges: { ...strings, description: 'Concrete non-blocking improvements, with file and line' },
})

const PULL_REQUEST = object({
  published: { type: 'boolean', description: 'False if you stopped before the pull request was open and up to date' },
  url: { type: 'string', description: 'Pull request URL, or an empty string if not published' },
  problem: { type: 'string', description: 'Why it was not published, or an empty string' },
})

// Each one matches a lens file in the issue-review skill
const REVIEWERS = ['requirements', 'correctness', 'quality']

const list = (items) => (items.length ? items.map((item) => `- ${item}`).join('\n') : '- None')

// Runs an agent that must follow a project skill. Resolves to null when the agent
// is stopped, hits an unrecoverable error or cannot load the skill.
async function withSkill(skill, prompt, options) {
  const { schema } = options
  const result = await agent(
    `First load the "${skill}" skill with the Skill tool, then follow it to do the task below.
If it cannot be loaded, do none of the task: return skillLoaded as false and fill the other fields with empty values.

${prompt}`,
    {
      ...options,
      schema: {
        ...schema,
        required: ['skillLoaded', ...schema.required],
        properties: { skillLoaded: { type: 'boolean' }, ...schema.properties },
      },
    },
  )
  if (result && !result.skillLoaded) {
    log(`Agent "${options.label}" could not load the "${skill}" skill`)
    return null
  }
  return result
}

async function required(skill, prompt, options) {
  const result = await withSkill(skill, prompt, options)
  if (result === null) throw new Error(`Agent "${options.label}" returned no result or could not load the "${skill}" skill`)
  return result
}

phase('Scope')
const scope = await required(
  'issue-scope',
  `Define the scope of GitHub issue #${issue}. Read it with "gh issue view ${issue} --comments".
${baseHint}
${answers ? `The user has already clarified:\n${answers}` : ''}`,
  { label: 'scope', schema: SCOPE },
)

if (scope.openBlockers.length) {
  return {
    status: 'blocked',
    blockedBy: scope.openBlockers,
    next: `Relaunch issue ${issue} once its blockers are closed`,
  }
}

// Workflows cannot ask for input mid-run, so stop here and relaunch with answers
if (scope.blockingQuestions.length) {
  return {
    status: 'needs-answers',
    questions: scope.blockingQuestions,
    next: `Relaunch with {"issue": ${issue}, "answers": "..."}`,
  }
}

const brief = `Issue #${issue}: ${scope.title}
${scope.summary}

Acceptance criteria:
${list(scope.acceptanceCriteria)}

Out of scope:
${list(scope.outOfScope)}
${answers ? `\nClarifications from the user:\n${answers}` : ''}`

phase('Plan')
const plan = await required(
  'issue-plan',
  `Write the implementation plan.

${brief}

Files likely affected:
${list(scope.affectedFiles)}`,
  { label: 'plan', schema: PLAN },
)

if (!plan.checkCommands.length) {
  return { status: 'no-checks', message: 'No type check, lint, test or build commands were found, so the result could not be verified.' }
}

const diffCommand = `git diff ${scope.baseBranch}...${branch}`

async function implement(label, feedback) {
  phase('Implement')
  const result = await required(
    'issue-implement',
    `Implement this work on the branch "${branch}", based on "${scope.baseBranch}".

${brief}

Plan:
${list(plan.steps)}

Tests to add:
${list(plan.testsToAdd)}
${feedback ? `\nThe previous version was rejected. Fix all of this:\n${feedback}` : ''}`,
    { label, schema: IMPLEMENTATION },
  )
  if (!result.committed) throw new Error(`Implementation was not committed: ${result.summary}`)
  return result
}

async function runChecks(label) {
  phase('Checks')
  const { results, workingTreeClean } = await required(
    'issue-checks',
    `Run these commands on the branch "${branch}":

${list(plan.checkCommands)}`,
    { label, schema: CHECKS },
  )

  const failures = results
    .filter((result) => result.exitCode !== 0)
    .map((result) => `${result.command} (exit ${result.exitCode}):\n${result.errorOutput}`)
  if (results.length < plan.checkCommands.length) failures.push('Some check commands were not run.')
  if (!workingTreeClean) failures.push('The working tree is not clean after running the checks.')
  return failures
}

function reviewOnce(reviewer, round, changedTests) {
  return withSkill(
    'issue-review',
    `Review the branch "${branch}" through the "${reviewer}" lens.
Read the diff with "${diffCommand}".

${brief}

Existing tests the author says were changed:
${list(changedTests)}`,
    { label: `${reviewer} (round ${round})`, phase: 'Review', schema: REVIEW },
  )
}

let approved = false
let stuckReason = ''
let feedback = ''
let reviews = []
const changedTests = new Set()

for (let round = 1; round <= MAX_REVIEW_ROUNDS; round++) {
  let failures = []

  for (let attempt = 1; attempt <= MAX_CHECK_ATTEMPTS; attempt++) {
    const suffix = `(round ${round}, attempt ${attempt})`
    const checkFeedback = failures.length ? `Failed checks:\n${list(failures)}` : ''
    const result = await implement(`implement ${suffix}`, [feedback, checkFeedback].filter(Boolean).join('\n\n'))
    result.changedExistingTests.forEach((test) => changedTests.add(test))
    failures = await runChecks(`checks ${suffix}`)
    if (!failures.length) break
    log(`Checks failed ${suffix}: ${failures.length} problem(s)`)
  }

  if (failures.length) {
    stuckReason = `Checks still fail after ${MAX_CHECK_ATTEMPTS} attempts:\n${list(failures)}`
    break
  }

  phase('Review')
  const outcomes = await parallel(
    REVIEWERS.map((reviewer) => async () => {
      // Retry once: a missing review must never count as an approval
      const review =
        (await reviewOnce(reviewer, round, [...changedTests])) ??
        (await reviewOnce(reviewer, round, [...changedTests]))
      return review && { key: reviewer, ...review }
    }),
  )
  reviews = outcomes.filter(Boolean)

  if (reviews.length < REVIEWERS.length) {
    stuckReason = 'At least one reviewer did not return a result or could not load its skill.'
    break
  }

  log(`Round ${round}: ${reviews.map((review) => `${review.key} ${review.score}/10`).join(', ')}`)
  approved = reviews.every((review) => review.score >= MIN_SCORE && review.blockers.length === 0)
  if (approved) break

  feedback = reviews
    .map((review) => `Review "${review.key}" (${review.score}/10)
Blockers:
${list(review.blockers)}
Requested changes:
${list(review.requestedChanges)}`)
    .join('\n\n')
  stuckReason = `Not approved after ${MAX_REVIEW_ROUNDS} review rounds:\n${feedback}`
}

phase('Pull request')
const scores = reviews.map((review) => `${review.key}: ${review.score}/10`)
const pullRequest = await required(
  'issue-pr',
  `Push "${branch}" and open or update a ${approved ? 'ready-for-review' : 'DRAFT'} pull request against "${scope.baseBranch}" that closes #${issue}.
Diff command: "${diffCommand}"

${brief}

Check commands${approved ? ' (all passed)' : ''}:
${list(plan.checkCommands)}

Latest completed review scores:
${list(scores)}

Known risks:
${list(plan.risks)}
${approved ? '' : `\nReason for the draft:\n${stuckReason}`}`,
  { label: approved ? 'open PR' : 'open draft PR', schema: PULL_REQUEST },
)

if (!pullRequest.published) {
  return { status: 'not-published', branch, problem: pullRequest.problem, scores, ...(approved ? {} : { stuckReason }) }
}

return {
  status: approved ? 'ready-for-human-review' : 'draft',
  url: pullRequest.url,
  scores,
  ...(approved ? {} : { stuckReason }),
}
