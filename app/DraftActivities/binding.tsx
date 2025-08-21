import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, Text, View } from "react-native";

import {
  useDeleteActivityMutation,
  useStatusUpdateMutation,
} from "@/process/Api/Services/AuthController";
import { swipeColors, Colors } from "@/constants/Colors";
import { ICON_SIZES, SWIPE_INPUT_RANGE } from "@/constants/Global";
import { useClassActivities } from "@/process/Api/Services/ServiceController";

import styles from "./styles";
import { ChevronRightIcon, UserRoundIcon } from "../../assets/Icons/Index";
import useAuthStore from "@/process/Stores/AuthStore";
import moment from "moment";

export const useDraftBinding = () => {
  const router = useRouter();
  const { t } = useTranslation("draft");
  const modalState=useAuthStore((state)=>state.draftModalState);
  const setModalState=useAuthStore((state)=>state.setdraftModalState);
  const swipeProgress = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  const { data: acceptedActivities,isLoading } = useClassActivities({
    isAccepted: false,
  });
  
  const sortedActivities = useMemo(() => {
    return acceptedActivities?.data?.slice()?.sort((a, b) => b.id - a.id);
  }, [acceptedActivities]);

  const cards = sortedActivities || [];

  const { mutate: statusUpdateMutate } = useStatusUpdateMutation();
  const { mutate: deleteActivityMutate } = useDeleteActivityMutation();

  const interpolateColor = swipeProgress.interpolate({
    inputRange: SWIPE_INPUT_RANGE,
    outputRange: [swipeColors.left, swipeColors.center, swipeColors.right],
    extrapolate: "clamp",
  });

  const markAsCompleted = (activityId: string) => {
    statusUpdateMutate({
      id: activityId,
      payload: { isAccepted: true },
    });
  };

  const handleDeleteActivity = (activityId: string) => {
    deleteActivityMutate(activityId);
  };

  return {
    router,
    t,
    cards,
    swipeProgress,
    currentIndex,
    modalVisible:modalState,
    setModalVisible:setModalState,
    setCurrentIndex,
    interpolateColor,
    markAsCompleted,
    handleDeleteActivity,
    isLoading
  };
};

export const renderCardItem = (
  card: any,
  index: number,
  currentIndex: number,
  interpolateColor: Animated.AnimatedInterpolation,
  t: (key: string) => string
) => {
  const isActive = index === currentIndex;

  return (
    <Animated.View
      style={[
        styles.contentContainer,
        { backgroundColor: isActive ? interpolateColor : Colors.white },
      ]}
    >
      <View style={styles.activityContent}>
        <Image
          source={require("../../assets/images/profileImage.png")}
          style={styles.avatar}
        />

        <View style={styles.activityDetails}>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>{card?.child?.name}</Text>
            <UserRoundIcon width={ICON_SIZES.small} height={ICON_SIZES.small} />
          </View>

          <View style={styles.activityRow}>
            <View style={styles.draftBadge}>
              <Text style={styles.draftText}>{t("draft")}</Text>
            </View>
            <Text style={styles.activityText} numberOfLines={1}>
              {card?.description}
            </Text>
          </View>
        </View>

        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{moment(card?.createdAt).format("h:mm ")}</Text>
          <ChevronRightIcon />
        </View>
      </View>

      <Animated.View
        style={[
          styles.contentPlaceholder,
          { backgroundColor: isActive ? interpolateColor : Colors.white },
        ]}
      >
        <Text style={styles.placeholderText}>{t("placeholder")}</Text>
      </Animated.View>
    </Animated.View>
  );
};
