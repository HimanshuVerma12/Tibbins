import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Radius,
  Spacing,
  WINDOW_WIDTH,
} from "@/constants/Global";
import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

const HomeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor,
    marginBottom: Spacing.sm,
    justifyContent: "space-around",
  },
  headerButton: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: Radius.sm,
    width: width * 0.4,
    borderColor: Colors.borderColor,
    borderWidth: 0.5,
    justifyContent: "space-around",
    alignItems: "center",
    marginRight: Spacing.xl,
  },
  headerButtonLeft: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    borderColor: Colors.borderColor,
    borderWidth: 0.5,
    justifyContent: "space-around",
    alignItems: "center",
  },
  headerText: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    color: Colors.textBold,
    marginLeft: 10,
  },
  headerTextLeft: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    color: Colors.textBold,
  },
  badge: {
    backgroundColor: Colors.textOne,
    borderRadius: Radius.sm + 1,
    paddingHorizontal: Spacing.xs + 8,
    paddingVertical: Spacing.sm + 2,
    marginLeft: Spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: Colors.slate900,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semiBold,
  },
  profileAvatar: {
    width: width * 0.09,
    height: width * 0.09,
    borderRadius: Radius.full,
  },
  draftActivitiesHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.blueLight,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor,
    bottom: 0,
  },
  draftActivitiesContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  draftBadgeContainer: {
    backgroundColor: Colors.blueDark,
    width: width * 0.05,
    height: width * 0.05,
    borderRadius: Radius.sm - 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  draftNumber: {
    color: Colors.slate50,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semiBold,
  },
  draftActivitiesText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.medium,
    color: Colors.textBold,
  },
  openButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.textThree,
  },
  openButtonText: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
    color: Colors.textBold,
  },
  activityItem: {
    backgroundColor: Colors.white,
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.textOne,
  },
  activityContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    margin: Spacing.xs,
  },
  statusDot: {
    width: width * 0.02,
    height: width * 0.02,
    borderRadius: Radius.full,
    marginRight: Spacing.xs,
  },
  draftDot: {
    backgroundColor: Colors.red,
  },
  completedDot: {
    backgroundColor: Colors.green,
  },
  avatar: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: Radius.full,
    marginRight: 5,
  },
  activityDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  userName: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.regular,
    color: Colors.black,
  },
  activityIcon: {
    fontSize: FontSizes.md,
    marginLeft: Spacing.md,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  draftBadge: {
    backgroundColor: Colors.red,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 5,
    borderRadius: Radius.sm,
    marginRight: Spacing.sm,
  },
  draftText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
  },
  activityText: {
    fontSize: FontSizes.base,
    color: Colors.textTwo,
    width: WINDOW_WIDTH * 0.44,
  },
  timeContainer: {
    alignItems: "center",
    marginLeft: Spacing.md,
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  timeText: {
    fontSize: FontSizes.base,
    color: Colors.textTwo,
    marginRight: Spacing,
  },
  chevron: {
    fontSize: FontSizes.xxl,
    color: Colors.textLite,
    marginBottom: Spacing.xs,
  },
  hiddenRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftAction: {
    backgroundColor: Colors.green,
    height: width,
    justifyContent: "center",
    alignItems: "center",
  },
  rightAction: {
    backgroundColor: Colors.redLight,
    height: width,
    justifyContent: "center",
    alignItems: "center",
  },
  leftActionText: {
    color: Colors.white,
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
  },
  calendarIcon: { marginRight: 5 },
  userIcon: { marginLeft: 9 },
  Loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  activityIcons: { marginLeft: 5 },
});

export default HomeScreenStyles;
