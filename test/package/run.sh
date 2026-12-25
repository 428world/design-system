#!/usr/bin/env bash
# Packs the library as npm does, installs it in a small application outside the repository, and builds it.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
app=$(mktemp -d)
trap 'rm -rf "$app"' EXIT

cp "$root"/test/package/{index.html,main.tsx,tsconfig.json,vite.config.js} "$app"
echo '{ "private": true, "type": "module" }' > "$app/package.json"

installed="$app/node_modules/@428world/design-system"
mkdir -p "$installed" "$app/node_modules/@types" "$app/node_modules/@vitejs"
(cd "$root" && npm pack --silent --ignore-scripts --pack-destination "$app" > /dev/null)
tar -xzf "$app"/*.tgz -C "$installed" --strip-components=1

# Only what an application has. If the library needs anything else, the build fails.
for dependency in react react-dom vite typescript @types/react @types/react-dom @vitejs/plugin-react; do
  ln -s "$root/node_modules/$dependency" "$app/node_modules/$dependency"
done

cd "$app"
node node_modules/typescript/bin/tsc
node node_modules/vite/bin/vite.js build

# Vite only warns about a missing file in CSS, so look for the fonts and images in the result.
for asset in GeistPixel-Square Unbounded-Latin app-icon cat-mark; do
  if ! compgen -G "dist/assets/$asset-*" > /dev/null; then
    echo "::error::The package does not include $asset."
    exit 1
  fi
done
for license in assets/fonts/GeistPixel assets/fonts/Unbounded components/Icon/pixelarticons; do
  if [[ ! -f "$installed/src/$license-LICENSE.txt" ]]; then
    echo "::error::The package does not include the license $license-LICENSE.txt."
    exit 1
  fi
done
echo "The package installs and builds."
