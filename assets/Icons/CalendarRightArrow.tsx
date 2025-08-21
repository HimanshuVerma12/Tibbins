import * as React from "react";
import Svg, { G, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const CalendarRightArrowIcon = (props) => (
  <Svg
    width={32}
    height={32}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G opacity={0.5} filter="url(#filter0_d_20425_13326)">
      <Path
        d="M2 7C2 3.68629 4.68629 1 8 1H24C27.3137 1 30 3.68629 30 7V23C30 26.3137 27.3137 29 24 29H8C4.68629 29 2 26.3137 2 23V7Z"
        fill="#E4E4E7"
      />
      <Path
        d="M8 1.5H24C27.0376 1.5 29.5 3.96243 29.5 7V23C29.5 26.0376 27.0376 28.5 24 28.5H8C4.96243 28.5 2.5 26.0376 2.5 23V7C2.5 3.96243 4.96243 1.5 8 1.5Z"
        stroke="#E4E4E7"
      />
      <Path
        d="M14 19L18 15L14 11"
        stroke="#18181B"
        strokeWidth={1.33}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs></Defs>
  </Svg>
);
export default CalendarRightArrowIcon;
