import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import {
  FontSizes,
  FontWeights,
  Spacing,
  Radius,
  WINDOW_WIDTH,
} from "@/constants/Global";

const DraftScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: WINDOW_WIDTH * 0.09,
    marginBottom: Spacing.xxl,
  },
  cardWrapper: {
    borderRadius: Radius.xxl + 4,
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.sm + 2,
    elevation: 5,
  },
  draftBadgeContainer: {
    backgroundColor: Colors.blueDark,
    width: WINDOW_WIDTH * 0.07,
    height: WINDOW_WIDTH * 0.05,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  draftNumber: {
    color: Colors.white,
    fontSize: FontSizes.base,
    fontWeight: FontWeights.semiBold,
  },
  title: {
    fontSize: FontSizes.base,
    color: Colors.black,
  },
  contentContainer: {
    width: WINDOW_WIDTH * 0.9,
    alignSelf: "center",
    backgroundColor: Colors.white,
    borderRadius: Radius.xxl,
    borderWidth: 1,
    margin: Spacing.lg,
    padding: Spacing.xs,
    borderColor: Colors.textOne,
  },
  activityContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    margin: Spacing.xs,
  },
  avatar: {
    width: WINDOW_WIDTH * 0.1,
    height: WINDOW_WIDTH * 0.1,
    borderRadius: Radius.full,
    marginRight: Spacing.md,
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
    fontWeight: FontWeights.semiBold,
    color: Colors.slate900,
    paddingRight: Spacing.sm,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  draftBadge: {
    backgroundColor: Colors.red,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs / 2,
    borderRadius: Radius.md,
    marginRight: Spacing.sm,
  },
  draftText: {
    color: Colors.white,
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.bold,
    letterSpacing: 0.5,
  },
  activityText: {
    fontSize: FontSizes.sm,
    color: Colors.textTwo,
  },
  timeContainer: {
    alignItems: "center",
    marginLeft: Spacing.md,
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: Spacing.lg - 2,
  },
  timeText: {
    fontSize: FontSizes.base,
    color: Colors.textTwo,
    marginRight: Spacing,
  },
  chevron: {
    fontSize: FontSizes.xl + 1,
    color: Colors.gray300,
    marginBottom: Spacing.sm / 2,
  },
  contentPlaceholder: {
    backgroundColor: Colors.sky50,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderStyle: "dotted",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: WINDOW_WIDTH * 0.5,
    paddingHorizontal: WINDOW_WIDTH * 0.28,
    alignSelf: "center",
    borderColor: Colors.sky800,
    marginBottom: Spacing.lg,
  },
  placeholderText: {
    fontSize: FontSizes.md,
    color: Colors.textTwo,
    fontWeight: FontWeights.medium,
  },
  collapseButton: {
    padding: Spacing.sm,
    paddingVertical: Spacing.lg,
    alignItems: "center",
    zIndex: 1,
  },
  SwiperContainer: { flex: 1, bottom: WINDOW_WIDTH * 0.14 },
  Loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});

export default DraftScreenStyles;
