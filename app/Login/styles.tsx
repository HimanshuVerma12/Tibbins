import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Radius,
  Spacing,
} from "@/constants/Global";

const LoginStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  formContainer: {
    padding: Spacing.xl,
    borderRadius: Radius.xl,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textLite,
    textAlign: "center",
    marginBottom: Spacing.xxl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semiBold,
    marginBottom: Spacing.sm,
    color: Colors.textBold,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    fontSize: FontSizes.md,
    backgroundColor: Colors.slate50,
  },
  inputError: {
    borderColor: Colors.red,
    backgroundColor: Colors.redLight,
  },
  passwordContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    paddingRight: 50,
    color:'#000'
  },
  eyeIcon: {
    position: "absolute",
    right: Spacing.sm,
    padding: Spacing.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: Colors.red,
    fontSize: FontSizes.sm,
    marginTop: Spacing.xs,
    fontWeight: FontWeights.medium,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    alignItems: "center",
    marginTop: Spacing.md,
  },
  loginButtonDisabled: {
    backgroundColor: Colors.primary,
  },
  loginButtonText: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semiBold,
  },
});

export default LoginStyles;
