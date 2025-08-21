import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { WINDOW_WIDTH, Radius, Spacing, FontSizes } from "@/constants/Global";

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  modalContent: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.md,
  },
  waveContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: WINDOW_WIDTH * 0.14,
    paddingHorizontal: Spacing.sm,
    backgroundColor: Colors.background,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.textOne,
    marginVertical: Spacing.md,
  },
  timerText: {
    backgroundColor: Colors.slate50,
    fontSize: FontSizes.lg,
    color: Colors.textBold,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.xxl,
    borderWidth: 1,
    borderColor: Colors.textOne,
    marginVertical: Spacing.md,
    alignSelf: "center",
  },
  releaseText: {
    alignSelf: "center",
    color: Colors.textTwo,
    justifyContent: "center",
    alignItems: "center",
  },
  bar: {
    width: 4,
    marginHorizontal: Spacing.xs / 2,
    borderRadius: Spacing.xs / 2,
    backgroundColor: Colors.wave,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xl,
    marginLeft: Spacing.md,
  },
  gradientBorder: {
    padding: 1,
    borderRadius: Radius.full,
  },
  innerButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm - 2,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.md - 2,
    borderRadius: Radius.full,
  },
  text: {
    color: Colors.textLite,
    fontSize: FontSizes.base,
  },
  micButton: {
    marginLeft: Spacing.lg - 1,
  },
});

export default styles;
