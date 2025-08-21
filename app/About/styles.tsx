import {  StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { FontSizes, Spacing, Radius, WINDOW_WIDTH } from "@/constants/Global";

const AboutMeEditScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  textInputContainer: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.textOne,
    marginBottom: Spacing.md,
    height: WINDOW_WIDTH * 0.5,
    width: WINDOW_WIDTH * 0.9,
    alignSelf: "center",
    marginTop: WINDOW_WIDTH * 0.08,
  },
  textInput: {
    fontSize: FontSizes.base,
    color: Colors.textFive,
    lineHeight:Spacing.xl+2,
    padding: Spacing.lg,
  },
  characterCount: {
    fontSize: FontSizes.base,
    color: Colors.textLite,
    flex: 1,
    paddingHorizontal: Spacing.xxl,
  },
});

export default AboutMeEditScreenStyles;
