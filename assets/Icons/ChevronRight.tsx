import * as React from "react";
import Svg, { Path } from "react-native-svg";
const ChevronRightIcon = (props) => (
  <Svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M6 11.9993L10 7.99927L6 3.99927"
      stroke="#71717A"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default ChevronRightIcon;
