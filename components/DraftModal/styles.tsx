import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Radius,
  Spacing,
  WINDOW_WIDTH,
} from "@/constants/Global";

const DraftStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    padding: Spacing.xl,
    alignItems: "center",
  },
  title: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.black,
    padding: Spacing.xxl + 2,
  },
  description: {
    fontSize: FontSizes.sm + 1,
    color: Colors.textLite,
    textAlign: "center",
    marginBottom: Spacing.xxl - 4,
    lineHeight: FontSizes.md + 2,
  },
  button: {
    backgroundColor: Colors.blueDark,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    width: WINDOW_WIDTH * 0.9,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm + 2,
  },
  buttonText: {
    color: Colors.slate50,
    fontWeight: FontWeights.medium,
    fontSize: FontSizes.md,
  },
  confirmIcon: {
    marginTop: Spacing.xxl - 1,
  },
  LineIcon: {
    bottom: Spacing.sm + 2,
  },
});

export default DraftStyles;
