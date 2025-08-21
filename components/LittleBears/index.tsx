import ActiveRadioIcon from "@/assets/Icons/ActiveRadio";
import { WINDOW_WIDTH } from "@/constants/Global";
import React, { useState } from "react";
import {
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CrossIcon, LineIcon } from "../../assets/Icons/Index";

const { width } = Dimensions.get("window");

const LittleBears = ({ visible, onClose, onSelectClassroom }) => {
  const [selectedClassroom, setSelectedClassroom] = useState(0);

  const classrooms = [
    { id: 0, name: "Little Bears", age: 3, children: 12 },
    { id: 1, name: "Little Bears", age: 3, children: 12 },
    { id: 2, name: "Little Bears", age: 3, children: 12 },
    { id: 3, name: "Little Bears", age: 3, children: 12 },
    { id: 4, name: "Little Bears", age: 3, children: 12 },
    { id: 5, name: "Little Bears", age: 3, children: 12 },
    { id: 6, name: "Little Bears", age: 3, children: 12 },
    { id: 7, name: "Little Bears", age: 3, children: 12 },
  ];

  const handleClassroomSelect = (id) => {
    setSelectedClassroom(id);
  };

  const handleConfirm = () => {
    onSelectClassroom && onSelectClassroom(classrooms[selectedClassroom]);
    onClose();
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
          <TouchableOpacity
            style={{
              alignItems: "center",
              justifyContent: "center",
              marginTop: 5,
            }}
          >
            <LineIcon />
          </TouchableOpacity>
          <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
              <Text style={styles.title}>Choose classroom</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <CrossIcon />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
            >
              {classrooms.map((classroom) => (
                <TouchableOpacity
                  key={classroom.id}
                  style={styles.classroomItem}
                  onPress={() => handleClassroomSelect(classroom.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.radioContainer}>
                    <View style={styles.radioButton}>
                      {selectedClassroom === classroom.id && (
                        <ActiveRadioIcon />
                      )}
                    </View>
                  </View>

                  <View style={styles.classroomInfo}>
                    <Text style={styles.classroomName}>{classroom.name}</Text>
                    <Text style={styles.classroomAge}>Age {classroom.age}</Text>
                  </View>

                  <Text style={styles.childrenCount}>
                    {classroom.children} children
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </SafeAreaView>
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
  },
  modalContainer: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: WINDOW_WIDTH * 1.8,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  closeButton: {
    padding: 5,
  },
  closeText: {
    fontSize: 18,
    color: "#999",
    fontWeight: "300",
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: "#d1d1d6",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  classroomItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    justifyContent: "center",
  },
  radioContainer: {
    marginRight: 16,
    bottom: 6,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#1E3A8A",
    justifyContent: "center",
    alignItems: "center",
  },

  classroomInfo: {
    flex: 1,
  },
  classroomName: {
    fontSize: 15,
    fontWeight: "400",
    color: "#18181B",
    marginBottom: 2,
  },
  classroomAge: {
    fontSize: 15,
    color: "#71717A",
  },
  childrenCount: {
    fontSize: 15,
    color: "#71717A",
  },
  cancelButton: {
    margin: 20,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  cancelText: {
    fontSize: 14,
    color: "#18181B",
    fontWeight: "500",
  },
});

export default LittleBears;
