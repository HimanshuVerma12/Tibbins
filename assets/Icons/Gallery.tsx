import * as React from "react";
import Svg, { Path } from "react-native-svg";
const GalleryIcon = (props) => (
  <Svg
    width={21}
    height={21}
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M2.75 2.16663H17.75M2.75 18.8333H17.75M4.41667 5.49996H16.0833C17.0038 5.49996 17.75 6.24615 17.75 7.16663V13.8333C17.75 14.7538 17.0038 15.5 16.0833 15.5H4.41667C3.49619 15.5 2.75 14.7538 2.75 13.8333V7.16663C2.75 6.24615 3.49619 5.49996 4.41667 5.49996Z"
      stroke="#18181B"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default GalleryIcon;
