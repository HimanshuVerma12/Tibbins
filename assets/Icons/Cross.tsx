import * as React from "react";
import Svg, { Path } from "react-native-svg";
const CrossIcon = (props) => (
  <Svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M14.8976 5.10095L5.09961 14.8989M5.09961 5.10095L14.8976 14.8989"
      stroke="#18181B"
      strokeWidth={1.33}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default CrossIcon;
