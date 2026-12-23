import appIcon from '../assets/app-icon.png';
import catMark from '../assets/cat-mark.png';
import { Tag } from '../components/Tag/Tag';
import './IntroHeader.css';

/** Repo header artwork as the title of the Introduction page. */
export function IntroHeader() {
  return (
    // sb-unstyled opts out of the Storybook docs typography
    <div className="sb-unstyled ds-root ds-intro">
      <div className="ds-intro__banner">
        <div className="ds-intro__text">
          <div className="ds-intro__package">
            <img src={appIcon} alt="" width={48} height={48} />
            @428world/design-system
          </div>
          <h1 className="ds-intro__title">
            428 Design
            <br />
            System
          </h1>
          <div className="ds-intro__tags">
            <Tag variant="accent" size="md">Melon slice</Tag>
            <Tag size="md">React + TS</Tag>
            <Tag size="md">Storybook 11</Tag>
          </div>
        </div>
        <img className="ds-intro__cat" src={catMark} alt="" />
      </div>
    </div>
  );
}
