import * as React from "react";
import Svg, { Path } from "react-native-svg";
const LineIcon = (props) => (
  <Svg
    width={45}
    height={4}
    viewBox="0 0 45 4"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path d="M2 2H43" stroke="#A1A1AA" strokeWidth={3} strokeLinecap="round" />
  </Svg>
);
export default LineIcon;
