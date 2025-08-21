import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Radius,
  Spacing,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "@/constants/Global";
import { StyleSheet } from "react-native";

const ProfileScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    // flex: 1,
  },
  profileSection: {
    backgroundColor: Colors.white,
    alignItems: "center",
    paddingVertical: WINDOW_HEIGHT * 0.04,
    paddingHorizontal: Spacing.lg,
  },
  profileImage: {
    width: WINDOW_WIDTH * 0.18,
    height: WINDOW_WIDTH * 0.18,
    borderRadius: WINDOW_WIDTH * 0.09,
    backgroundColor: Colors.borderColor,
    marginBottom: Spacing.md,
  },
  profileName: {
    fontSize: WINDOW_WIDTH * 0.045,
    fontWeight: FontWeights.semiBold,
    color: Colors.textBold,
    marginBottom: Spacing.xxl,
    textAlign: "center",
  },
  changePictureButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: Radius.lg,
    backgroundColor: Colors.white,
  },
  changePictureText: {
    fontSize: FontSizes.base,
    color: Colors.textFour,
    marginLeft: Spacing.sm,
  },
  aboutSection: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
  },
  aboutHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  aboutTitle: {
    fontSize: WINDOW_WIDTH * 0.05,
    fontWeight: FontWeights.regular,
    color: Colors.black,
  },
  editButtonContainer: {
    padding: Spacing.xs,
  },
  editButton: {
    fontSize: FontSizes.md,
    color: Colors.blueDark,
    fontWeight: FontWeights.medium,
    textDecorationLine: "underline",
  },
  aboutText: {
    fontSize: FontSizes.base,
    lineHeight: WINDOW_WIDTH * 0.06,
    color: Colors.textFive,
    textAlign: "left",
  },
  signOutSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: WINDOW_WIDTH * 0.4,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.textOne,
    borderRadius: Radius.lg,
    width: WINDOW_WIDTH * 0.9,
  },
  signOutText: {
    fontSize: FontSizes.base,
    color: Colors.textFour,
    marginLeft: Spacing.sm,
  },
  versionText: {
    fontSize: FontSizes.sm,
    color: Colors.textLite,
    textAlign: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: WINDOW_WIDTH * 0.04,
  },
  logOutModal: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
});

export default ProfileScreenStyles;
