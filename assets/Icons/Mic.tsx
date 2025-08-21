import * as React from "react";
import Svg, { Rect, Path } from "react-native-svg";
const MicIcon = (props) => (
  <Svg
    width={61}
    height={61}
    viewBox="0 0 61 61"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Rect width={61} height={61} rx={30.5} fill="#1E3A8A" />
    <Path
      d="M37.5 28.5V30.5C37.5 32.3565 36.7625 34.137 35.4497 35.4497C34.137 36.7625 32.3565 37.5 30.5 37.5M30.5 37.5C28.6435 37.5 26.863 36.7625 25.5503 35.4497C24.2375 34.137 23.5 32.3565 23.5 30.5V28.5M30.5 37.5V40.5M30.5 20.5C29.7044 20.5 28.9413 20.8161 28.3787 21.3787C27.8161 21.9413 27.5 22.7044 27.5 23.5V30.5C27.5 31.2956 27.8161 32.0587 28.3787 32.6213C28.9413 33.1839 29.7044 33.5 30.5 33.5C31.2956 33.5 32.0587 33.1839 32.6213 32.6213C33.1839 32.0587 33.5 31.2956 33.5 30.5V23.5C33.5 22.7044 33.1839 21.9413 32.6213 21.3787C32.0587 20.8161 31.2956 20.5 30.5 20.5Z"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default MicIcon;
