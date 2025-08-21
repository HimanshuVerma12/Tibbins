import * as React from "react"
import Svg, { Path } from "react-native-svg"
const TrashIcon = (props) => (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={22}
    fill="none"
    {...props}
  >
    <Path
      stroke="#EF4444"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.33}
      d="M1 5h18m-2 0v14c0 1-1 2-2 2H5c-1 0-2-1-2-2V5m3 0V3c0-1 1-2 2-2h4c1 0 2 1 2 2v2m-6 5v6m4-6v6"
    />
  </Svg>
)
export default TrashIcon;

