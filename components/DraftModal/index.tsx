import React from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";

import { useTranslation } from "react-i18next";
import DraftStyles from "./styles";
import { ConfirmIcon, LineIcon } from "../../assets/Icons/Index";

const DraftActivityModal = ({ visible, onClose }) => {
  const { t: translate } = useTranslation("common");

  return (
    <Modal visible={visible} transparent animationType="slide" transparent>
      <View style={DraftStyles.overlay}>
        <View style={DraftStyles.container}>
          <TouchableOpacity onPress={onClose}>
            <LineIcon style={DraftStyles.LineIcon} />
          </TouchableOpacity>
          <ConfirmIcon style={DraftStyles.confirmIcon} />
          <Text style={DraftStyles.title}>
            {translate("SwipeModal.Swiping")}
          </Text>
          <Text style={DraftStyles.description}>
            {translate("SwipeModal.SwipingDiscription")}
          </Text>
          <TouchableOpacity style={DraftStyles.button} onPress={onClose}>
            <Text style={DraftStyles.buttonText}>
              {translate("SwipeModal.Button")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DraftActivityModal;
