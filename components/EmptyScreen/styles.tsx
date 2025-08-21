import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { FontSizes, FontWeights, Spacing } from "@/constants/Global";

const EmptyScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.mutedBackground,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: "space-between",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    color: Colors.textFour,
    textAlign: "center",
  },
  icon: {
    marginBottom: Spacing.lg,
  },
});

export default EmptyScreenStyles;
