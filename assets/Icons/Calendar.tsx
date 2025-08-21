import * as React from "react"
import Svg, { Path } from "react-native-svg"
const CalendarIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <Path
      stroke="#18181B"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.33}
      d="M5.333 1.333V4m5.334-2.667V4M2 6.667h12m-10.667-4h9.334C13.403 2.667 14 3.264 14 4v9.333c0 .737-.597 1.334-1.333 1.334H3.333A1.333 1.333 0 0 1 2 13.333V4c0-.736.597-1.333 1.333-1.333Z"
    />
  </Svg>
)
export default CalendarIcon
