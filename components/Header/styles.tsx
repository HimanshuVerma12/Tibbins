import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Spacing,
} from "@/constants/Global";

const HeaderStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs + 1,
    backgroundColor: Colors.white, 
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor, 
  },
  backButton: {
    padding: Spacing.sm, 
  },
  headerTitle: {
    fontSize: FontSizes.lg, 
    fontWeight: FontWeights.medium,
    color: Colors.black, 
  },
  placeholder: {
    width: Spacing.xl*2, 
  },
});

export default HeaderStyles;
