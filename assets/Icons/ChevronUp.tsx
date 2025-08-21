import * as React from "react";
import Svg, { Path } from "react-native-svg";
const ChevronUpIcon = (props) => (
  <Svg
    width={17}
    height={16}
    viewBox="0 0 17 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M11.8327 7.33333L8.49935 4L5.16602 7.33333M11.8327 12L8.49935 8.66667L5.16602 12"
      stroke="#6B7280"
      strokeWidth={1.33}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default ChevronUpIcon;
