// components/WarningBox.tsx
import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useTranslation } from "react-i18next";
import {AlertIcon} from "../../assets/Icons/Index"; // Update path if needed

const WINDOW_WIDTH = Dimensions.get("window").width;

interface WarningBoxProps {
  titleKey: string;
  subtitleKey: string;
  containerStyle?: object;
}

const WarningBox: React.FC<WarningBoxProps> = ({
  titleKey,
  subtitleKey,
  containerStyle,
}) => {
    const { t: translate } = useTranslation("main");

  return (
    <View style={[styles.warningBox, containerStyle]}>
      <View style={styles.row}>
        <AlertIcon width={20} height={20} style={styles.icon} />
        <Text style={styles.title}>
            {translate(titleKey)}
            </Text>
      </View>
      <Text style={styles.subtitle}>{translate(subtitleKey)}</Text>
    </View>
  );
};

export default WarningBox;

const styles = StyleSheet.create({
  warningBox: {
    backgroundColor: "#FFFFFF",
    borderColor: "#DC2626",
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    position: "absolute",
    bottom: WINDOW_WIDTH * 0.47,
    alignSelf: "center",
    width: WINDOW_WIDTH * 0.94,
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  icon: {
    marginTop: 5,
  },
  title: {
    color: "#DC2626",
    fontWeight: "400",
    fontSize: 16,
  },
  subtitle: {
    color: "#DC2626",
    paddingLeft: 29,
  },
});
