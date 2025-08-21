import React from "react";
import { Text, TouchableOpacity, View, Dimensions } from "react-native";
import moment from "moment";
import { Image } from "expo-image";
import WaveAnimation from "@/components/WaveAnimation";
import {
  BadgeIcon,
  BedIcon,
  ChevronRightIcon,
  FoodIcon,
  ToiletIcon,
  TrashIcon,
} from "../../assets/Icons/Index";
import { ICON_SIZES } from "@/constants/Global";
import { Colors } from "@/constants/Colors";

const { width } = Dimensions.get("window");

export const renderItem = ({
  data,
  swipeValues,
  completedSwipes,
  handleAnimationComplete,
  translate,
  styles,
}: any) => {
  const itemKey = data.item.id.toString();
  const currentSwipeValue = swipeValues[itemKey] || 0;
  const showWave = completedSwipes[itemKey] === true;

  return (
    <TouchableOpacity style={styles.activityItem} activeOpacity={1}>
      <View style={styles.activityContent}>
        <WaveAnimation
          isVisible={showWave}
          swipeValue={currentSwipeValue}
          itemStatus={data?.item?.isAccepted}
          onAnimationComplete={() => handleAnimationComplete(itemKey)}
        />
        <View
          style={[
            styles.statusDot,
            data?.item?.isAccepted === false ||
            data?.item?.isAccepted === "false"
              ? styles.draftDot
              : styles.completedDot,
          ]}
        />

        <Image
          source={require("../../assets/images/profileImage.png")}
          style={styles.avatar}
        />

        <View style={styles.activityDetails}>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>{data.item.child?.name}</Text>
            {data.item.type === "food" && (
              <FoodIcon
                width={ICON_SIZES.small}
                height={ICON_SIZES.small}
                style={styles.activityIcons}
              />
            )}
            {data.item.type === "sleep" && (
              <BedIcon
                width={ICON_SIZES.small}
                height={ICON_SIZES.small}
                style={styles.activityIcons}
              />
            )}
            {data.item.type === "hygiene" && (
              <ToiletIcon
                width={ICON_SIZES.small}
                height={ICON_SIZES.small}
                style={styles.activityIcons}
              />
            )}
          </View>

          <View style={styles.activityRow}>
            {!data.item.isAccepted ? (
              <View style={styles.draftBadge}>
                <Text style={styles.draftText}>{translate("home:draft")}</Text>
              </View>
            ) : (
              <BadgeIcon style={{marginRight:5}}/>
            )}
            <Text style={styles.activityText} numberOfLines={1}>
              {data.item.description}
            </Text>
          </View>
        </View>

        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>
            {moment(data.item.createdAt).format("h:mm ")}
          </Text>
          <ChevronRightIcon />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export const renderHiddenItem = ({
  data,
  swipeDirections,
  styles,
  translate,
}: any) => {
  const itemKey = data.item.id.toString();
  const direction = swipeDirections[itemKey];

  return (
    <View style={styles.hiddenRow}>
      {direction === "right" && (
        <TouchableOpacity style={[styles.leftAction, { width }]}>
          <Text style={styles.leftActionText}>{translate("completed")}</Text>
        </TouchableOpacity>
      )}
      {direction === "left" && (
        <TouchableOpacity style={[styles.rightAction, { width }]}>
          <TrashIcon width={ICON_SIZES.medium} height={ICON_SIZES.medium} color={Colors.red} />
        </TouchableOpacity>
      )}
    </View>
  );
};
