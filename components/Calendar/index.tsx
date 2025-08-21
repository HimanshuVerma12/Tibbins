import ResetIcon from "@/assets/Icons/Reset";
import { WINDOW_WIDTH } from "@/constants/Global";
import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Calendar } from "react-native-calendars";
import CalendarLeftArrowIcon from "@/assets/Icons/CalendarLeftArrow";
import CalendarRightArrowIcon from "@/assets/Icons/CalendarRightArrow";
import moment from "moment";
import LineIcon from "@/assets/Icons/Line";


const CalendarModal = ({ visible, onClose, onConfirm, initialDate }) => {
  const [selectedDate, setSelectedDate] = useState(
    initialDate || moment().format("YYYY-MM-DD")
  );

  const today = moment().format("YYYY-MM-DD");
  const yesterday = moment().subtract(1, "day").format("YYYY-MM-DD");
  const tomorrow = moment().add(1, "day").format("YYYY-MM-DD");

  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
  };

  const handleQuickSelect = (date) => {
    setSelectedDate(date);
  };

  const handleReset = () => {
    setSelectedDate(today);
  };

  const handleConfirm = () => {
    onConfirm(selectedDate);
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const markedDates = {
    [selectedDate]: {
      selected: true,
      selectedColor: "#1E3A8A",
      selectedTextColor: "#FFFFFF",
      customStyles: {
        container: {
          backgroundColor: "#1E3A8A",
          borderRadius: 6,
        },
      },
    },
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LineIcon style={{ bottom: 15,alignSelf:'center' }} />

          <Calendar
            current={selectedDate}
            onDayPress={handleDayPress}
            markingType="custom"
            renderArrow={(direction) =>
              direction === "left" ? (
                <CalendarLeftArrowIcon />
              ) : (
                <CalendarRightArrowIcon />
              )
            }
            markedDates={markedDates}
            theme={{
              calendarBackground: "#FFFFFF",
              textSectionTitleColor: "#1E3A8A",
              selectedDayBackgroundColor: "#1E3A8A",
              selectedDayTextColor: "#FFFFFF",
              todayTextColor: "#1E3A8A",
              dayTextColor: "#1F2937",
              textDisabledColor: "#D1D5DB",
              arrowColor: "#18181B",
              disabledArrowColor: "#D1D5DB",
              monthTextColor: "#1F2937",
              indicatorColor: "#1E3A8A",
              textDayFontFamily: "System",
              textMonthFontFamily: "System",
              textDayHeaderFontFamily: "System",
              textDayFontWeight: "400",
              textMonthFontWeight: "600",
              textDayHeaderFontWeight: "400",
              textDayFontSize: 16,
              textMonthFontSize: 18,
              textDayHeaderFontSize: 13,
            }}
            style={styles.calendar}
            hideExtraDays={false}
            firstDay={0}
          />

        <View style={styles.quickSelectContainer}>
            <TouchableOpacity
              style={[
                styles.quickSelectButton,
                selectedDate === yesterday && styles.quickSelectButtonActive,
              ]}
              onPress={() => handleQuickSelect(yesterday)}
            >
              <Text
                style={[
                  styles.quickSelectText,
                  selectedDate === yesterday && styles.quickSelectTextActive,
                ]}
              >
                Yesterday
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quickSelectButton,
                selectedDate === today && styles.quickSelectButtonActive,
              ]}
              onPress={() => handleQuickSelect(today)}
            >
              <Text
                style={[
                  styles.quickSelectText,
                  selectedDate === today && styles.quickSelectTextActive,
                ]}
              >
                Today
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quickSelectButton,
                selectedDate === tomorrow && styles.quickSelectButtonActive,
              ]}
              onPress={() => handleQuickSelect(tomorrow)}
            >
              <Text
                style={[
                  styles.quickSelectText,
                  selectedDate === tomorrow && styles.quickSelectTextActive,
                ]}
              >
                Tomorrow
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <ResetIcon height={13} width={13} style={{ marginRight: 5 }} />
            <Text>Reset</Text>
          </TouchableOpacity>

          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmText}>✓ Confirm</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancel}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    width: WINDOW_WIDTH,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
    bottom: 0,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#D1D5DB",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  calendar: {
    borderRadius: 8,
    marginBottom: 20,
  },
  quickSelectContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#E4E4E7",
    padding: 10,
    borderRadius: 5,
  },
  quickSelectButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  quickSelectButtonActive: {
    backgroundColor: "#EEF2FF",
    borderColor: "#1E3A8A",
  },
  quickSelectText: {
    fontSize: 12,
    color: "#18181B",
    fontWeight: "500",
  },
  quickSelectTextActive: {
    color: "#1E3A8A",
  },
  resetButton: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    marginBottom: 16,
  },
  resetText: {
    fontSize: 12,
    color: "#18181B",
    fontWeight: "500",
  },
  actionContainer: {
    gap: 12,
  },
  confirmButton: {
    backgroundColor: "#1E3A8A",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
  },
  confirmText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "transparent",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
  },
  cancelText: {
    color: "#18181B",
    fontSize: 12,
    fontWeight: "500",
  },
});

export default CalendarModal;
