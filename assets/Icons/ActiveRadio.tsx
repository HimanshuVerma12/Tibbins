import * as React from "react";
import Svg, { G, Path, Defs, ClipPath, Rect } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const ActiveRadioIcon = (props) => (
  <Svg
  width={14}
  height={14}
  viewBox="0 0 14 14"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  {...props}
>
  <Path
    d="M7.00033 12.8334C10.222 12.8334 12.8337 10.2217 12.8337 7.00008C12.8337 3.77842 10.222 1.16675 7.00033 1.16675C3.77866 1.16675 1.16699 3.77842 1.16699 7.00008C1.16699 10.2217 3.77866 12.8334 7.00033 12.8334Z"
    fill="#1E3A8A"
    stroke="#1E3A8A"
    strokeWidth={1.33}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</Svg>
);
export default ActiveRadioIcon;
