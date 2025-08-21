import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Spacing,
  WINDOW_WIDTH,
} from "@/constants/Global";
import { StyleSheet } from "react-native";

const ButtonStyles = StyleSheet.create({
    button: {
        backgroundColor: Colors.primary, 
        borderRadius: Spacing.sm,
        alignItems: 'center',
        width: WINDOW_WIDTH * 0.9,
        height:WINDOW_WIDTH*0.1,
        alignSelf: "center",
        justifyContent:'center'
      },
      text: {
        color: Colors.slate50,
        fontSize: FontSizes.md,
        fontWeight: FontWeights.medium,
      },
});

export default ButtonStyles;
