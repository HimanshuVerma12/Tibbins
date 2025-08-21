import {
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import React, { useState, useCallback } from "react";
import { SwipeListView } from "react-native-swipe-list-view";

import { ICON_SIZES, WINDOW_WIDTH } from "@/constants/Global";
import CalendarModal from "@/components/Calendar";
import LittleBears from "@/components/LittleBears";
import useAuthStore from "@/process/Stores/AuthStore";

import {
  renderItem as renderItemUtil,
  renderHiddenItem as renderHiddenItemUtil,
} from "../../components/HomeBinding/renderUtils";
import Loader from "@/components/Loader";
import styles from "../../components/HomeBinding/styles";
import { CalendarIcon, UserRoundIcon } from "../../assets/Icons/Index";
import { useHomeScreenLogic } from "../../components/HomeBinding/homebinding";

const HomeScreen = () => {
  const router = useRouter();
  const { t: translate } = useTranslation("home");
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [classVisible, setClassVisible] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState(null);
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  
  const hydrated = useAuthStore((state) => state.hydrated);
  const homeScreenLoading = useAuthStore((state) => state.homeScreenLoading);

  const {
    sortedActivities,
    handleSwipeValueChange,
    swipeValues,
    completedSwipes,
    swipeDirections,
    handleAnimationComplete,
    draftCount,
    isClassActivitiesLoading
  } = useHomeScreenLogic();

  const renderItem = useCallback(
    (data) =>
      renderItemUtil({
        data,
        swipeValues,
        completedSwipes,
        handleAnimationComplete,
        translate,
        styles,
      }),
    [swipeValues, completedSwipes, handleAnimationComplete]
  );

  const renderHiddenItem = useCallback(
    (data) =>
      renderHiddenItemUtil({
        data,
        swipeDirections,
        translate,
        styles,
      }),
    [swipeDirections]
  );

  if (homeScreenLoading||isClassActivitiesLoading||!hydrated) {
    return (
     <Loader/>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButtonLeft}
          onPress={() => setIsCalendarVisible(true)}
        >
          <CalendarIcon
            width={ICON_SIZES.mini}
            height={ICON_SIZES.mini}
            style={styles.calendarIcon}
          />
          <Text style={styles.headerTextLeft}>{translate("calendar")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => setClassVisible(true)}
        >
          <UserRoundIcon
            width={ICON_SIZES.mini}
            height={ICON_SIZES.mini}
            style={styles.userIcon}
          />
          <Text style={styles.headerText}>{translate("classroom")}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{translate("classCount")}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.navigate("/Profile")}>
          <Image
            source={require("../../assets/images/profileImage.png")}
            style={styles.profileAvatar}
          />
        </TouchableOpacity>
      </View>

      <CalendarModal
        visible={isCalendarVisible}
        onClose={() => setIsCalendarVisible(false)}
        onConfirm={setSelectedDate}
        initialDate={selectedDate}
      />

      <SwipeListView
        data={sortedActivities}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        rightOpenValue={-WINDOW_WIDTH}
        keyExtractor={(item) => item.id.toString()}
        onSwipeValueChange={handleSwipeValueChange}
        showsVerticalScrollIndicator={false}
      />

      <LittleBears
        visible={classVisible}
        onClose={() => setClassVisible(false)}
        onSelectClassroom={setSelectedClassroom}
      />

      {draftCount > 0 && (
        <View style={styles.draftActivitiesHeader}>
          <View style={styles.draftActivitiesContent}>
            <View style={styles.draftBadgeContainer}>
              <Text style={styles.draftNumber}>{draftCount}</Text>
            </View>
            <Text style={styles.draftActivitiesText}>
              {translate("draftActivities")}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.openButton}
            onPress={() => router.navigate("/DraftActivities")}
          >
            <Text style={styles.openButtonText}>{translate("open")}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default HomeScreen;
