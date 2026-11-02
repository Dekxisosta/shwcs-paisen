import { LOGO_PATH_1, LOGO_PATH_2 } from "./logo-paths";

/** Shared <symbol> definitions (#paw, #logo) referenced via <use href="#..."/> */
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="paw" viewBox="0 0 24 24">
          <ellipse cx="12" cy="16" rx="5.5" ry="4.5" />
          <ellipse cx="5.5" cy="10" rx="2.2" ry="3" />
          <ellipse cx="9.5" cy="5.5" rx="2.2" ry="3" />
          <ellipse cx="14.5" cy="5.5" rx="2.2" ry="3" />
          <ellipse cx="18.5" cy="10" rx="2.2" ry="3" />
        </symbol>
        <symbol id="logo" viewBox="0 0 413 406">
          <path fill={LOGO_PATH_1.fill} fillRule="evenodd" d={LOGO_PATH_1.d} />
          <path fill={LOGO_PATH_2.fill} fillRule="evenodd" d={LOGO_PATH_2.d} />
        </symbol>
      </defs>
    </svg>
  );
}
