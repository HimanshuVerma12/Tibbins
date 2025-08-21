import * as React from "react"
import Svg, { Path } from "react-native-svg"
const UserRoundIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={16}
    fill="none"
    {...props}
  >
    <Path
      stroke="#18181B"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.33}
      d="M12.5 14a5.334 5.334 0 0 0-5.333-5.333m0 0A5.333 5.333 0 0 0 1.834 14m5.333-5.333a3.333 3.333 0 1 0 0-6.667 3.333 3.333 0 0 0 0 6.667Zm8 4.666c0-2.246-1.333-4.333-2.666-5.333a3.334 3.334 0 0 0-.3-5.533"
    />
  </Svg>
)
export default UserRoundIcon
