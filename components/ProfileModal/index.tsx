import CrossIcon from "@/assets/Icons/Cross";
import React from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const CustomModal = ({
  visible,
  onClose,
  title = "",
  options = [],
  height = height,
  iconSize = 20,
  containerStyle = {},
  optionStyle = {},
  titleStyle = {},
  optionTextStyle = {},
  optionsDirection = "row", 
  subTitle,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={[styles.modalContainer, { height }, containerStyle]}>
              <View style={styles.header}>
                <Text style={[styles.title, titleStyle]}>{title}</Text>
                <TouchableOpacity onPress={onClose}>
                  <CrossIcon color="#555" />
                </TouchableOpacity>
              </View>
              {subTitle && (
                <Text
                  style={{ fontSize: 14, color: "#71717A", marginBottom: 18 ,marginLeft:5}}
                >
                  Are you sure you want to log out of your account?
                </Text>
              )}
              <View
                style={[
                  styles.optionsContainer,
                  optionsDirection === "column" && { flexDirection: "column" },
                ]}
              >
                {options.map((option, index) => {
                  const Icon = option.icon;
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[styles.optionButton, optionStyle, option.style]}
                      onPress={option.onPress}
                    >
                      {Icon && (
                        <Icon
                          width={iconSize}
                          height={iconSize}
                          color={option.iconColor || "#000"}
                          style={{ marginRight: 8 }}
                        />
                      )}
                      <Text
                        style={[
                          styles.optionText,
                          optionTextStyle,
                          option.textStyle,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    paddingLeft: 6,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingVertical: 18,
    paddingHorizontal: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E4E4E7",
    margin: 5,
    justifyContent: "center",
  },
  optionText: {
    fontSize: 14,
  },
});

export default CustomModal;
