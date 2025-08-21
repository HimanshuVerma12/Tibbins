import React from "react";
import Swiper from "react-native-deck-swiper";
import { TouchableOpacity, View, Text } from "react-native";

import EmptyScreen from "@/components/EmptyScreen";
import DraftActivityModal from "@/components/DraftModal";

import styles from "./styles";
import Loader from "@/components/Loader";
import { Colors } from "@/constants/Colors";
import { ICON_SIZES } from "@/constants/Global";
import { ChevronUpIcon } from "../../assets/Icons/Index";
import { useDraftBinding, renderCardItem } from "./binding";
import { SafeAreaView } from "react-native-safe-area-context";

const DraftActivitiesScreen = () => {
  const {
    router,
    t,
    cards,
    swipeProgress,
    currentIndex,
    modalVisible,
    setModalVisible,
    setCurrentIndex,
    interpolateColor,
    markAsCompleted,
    handleDeleteActivity,
    isLoading,
  } = useDraftBinding();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      {cards.length > 0 && currentIndex < cards.length && (
        <View style={styles.headerLeft}>
          <View style={styles.draftBadgeContainer}>
            <Text style={styles.draftNumber}>{cards?.length}</Text>
          </View>
          <Text style={styles.title}>{t("title")}</Text>
        </View>
      )}

      {cards.length > 0 && currentIndex < cards.length ? (
        <View style={styles.SwiperContainer}>
          <Swiper
            cards={cards}
            renderCard={(card, index) =>
              renderCardItem(card, index, currentIndex, interpolateColor, t)
            }
            cardIndex={currentIndex}
            onSwiping={(x) => swipeProgress.setValue(x)}
            onSwiped={() => {
              swipeProgress.setValue(0);
              setCurrentIndex((prev) => prev + 1);
            }}
            onSwipedRight={(index) => {
              const activity = cards[index];
              if (activity && activity.id) markAsCompleted(activity.id);
            }}
            onSwipedLeft={(index) => {
              const activity = cards[index];
              if (activity && activity.id) handleDeleteActivity(activity.id);
            }}
            backgroundColor="transparent"
            stackSize={3}
            stackSeparation={1}
            verticalSwipe={false}
          />
        </View>
      ) : (
        <EmptyScreen />
      )}

      {cards?.length > 0 && currentIndex < cards?.length && (
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.collapseButton}
        >
          <ChevronUpIcon
            width={ICON_SIZES.medium}
            height={ICON_SIZES.medium}
            color={Colors.textTwo}
          />
        </TouchableOpacity>
      )}

      <DraftActivityModal
        visible={modalVisible}
        onClose={() => ( setModalVisible(false))}
      />
    </SafeAreaView>
  );
};

export default DraftActivitiesScreen;
