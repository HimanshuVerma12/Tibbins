import { Dimensions, Platform } from "react-native";
const { width, height } = Dimensions.get("window");

const WINDOW_WIDTH = width;
const WINDOW_HEIGHT = height;

const FontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
};

const FontWeights = {
  light: "300",
  regular: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
};

const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

const Radius = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  xxl: 16,
  full: 100,
};

const ICON_SIZES = {
  mini:15,
  small: 18,
  medium: 24,
  large: 32,
};

 const SWIPE_INPUT_RANGE = [-300, 0, 300];
 
 const KEYBOARD_VERTICAL_OFFSET = Platform.OS === "ios" ? 0 : -120;

export {
  FontSizes,
  FontWeights,
  Spacing,
  Radius,
  WINDOW_WIDTH,
  WINDOW_HEIGHT,
  ICON_SIZES,
  SWIPE_INPUT_RANGE,
  KEYBOARD_VERTICAL_OFFSET
};



