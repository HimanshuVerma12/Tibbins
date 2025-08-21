import { Tabs } from "expo-router";
import React, { useState } from "react";
import Recorder from "@/components/Recorder";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, TouchableOpacity } from "react-native";
import { useMicrophonePermissions } from "@speechmatics/expo-two-way-audio";
import { BedDouble, Mic, Milk, NotebookPen, Toilet } from "lucide-react-native";
import useRefreshSession from "@/process/Api/Hooks/useRefreshSession";

import { Radius, Spacing, WINDOW_WIDTH } from "@/constants/Global";
import WarningBox from "@/components/WarningBox";
import { handlePermissionRequest } from "@/components/Permissions";
import { Colors } from "@/constants/Colors";

// Reusable Tab Button
const TabButton = ({ onPress, onPressIn, onPressOut, style, ...props }) => (
  <TouchableOpacity
    {...props}
    onPress={onPress}
    onPressIn={onPressIn}
    onPressOut={onPressOut}
    style={[props.style, style]}
  />
);

// Icon generator
const renderIcon =
  (IconComponent, forceColor) =>
  ({ color }) =>
    <IconComponent size={24} color={forceColor || color} />;

export default function TabLayout() {
  const [modalVisible, setModalVisible] = useState(false);
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [showWarning, setShowWarning] = useState(null);

  // Auto-refresh session when user is in authenticated area
  useRefreshSession();

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const handlePermission = () => {
    if (micPermission?.status === "granted") {
      openModal();
    } else {
      handlePermissionRequest(requestMicPermission);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {showWarning && (
        <WarningBox titleKey="warningTitle" subtitleKey="warningSubtitle" />
      )}
      <Recorder
        visible={modalVisible}
        onClose={closeModal}
        setShowWarning={setShowWarning}
      />
      <Tabs
        screenOptions={{
          // tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "index",
            tabBarIcon: renderIcon(BedDouble),
            tabBarButton: (props) => (
              <TabButton
                {...props}
                onPress={props.onPress}
                style={styles.sideBtn}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="toilet"
          options={{
            title: "",
            tabBarIcon: renderIcon(Toilet),
            tabBarButton: (props) => (
              <TabButton
                {...props}
                onPress={props.onPress}
                style={styles.sideBtn}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="bedDouble"
          options={{
            title: "",
            tabBarIcon: renderIcon(Mic, "white"),
            tabBarButton: (props) => (
              <TabButton
                {...props}
                onPressIn={handlePermission}
                onPressOut={closeModal}
                style={styles.centerBtn}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="vegetarian"
          options={{
            title: "",
            tabBarIcon: renderIcon(Milk),
            tabBarButton: (props) => (
              <TabButton
                {...props}
                onPress={props.onPress}
                style={styles.sideBtn}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="notebookPen"
          options={{
            title: "",
            tabBarIcon: renderIcon(NotebookPen),
            tabBarButton: (props) => (
              <TabButton
                {...props}
                onPress={props.onPress}
                style={styles.sideBtn}
              />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  tabBar: {
    height: WINDOW_WIDTH * 0.21,
    paddingHorizontal: Spacing.md-2,
  },
  centerBtn: {
    height: WINDOW_WIDTH * 0.15,
    borderRadius: Radius.xl,
    backgroundColor: Colors.blueDark,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.md-2,
    marginHorizontal:Spacing.sm,
  },
  sideBtn: {
    height: WINDOW_WIDTH * 0.15,
    borderRadius: Radius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.md-2,
    borderWidth: 1,
    borderColor: "#E4E4E7",
    marginHorizontal: Spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.xl,
    paddingBottom:  Spacing.xl,
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: Spacing.xl,
    borderRadius: Radius.xl,
  },
  closeText: {
    color:Colors.blueDark,
    marginTop: Spacing.md,
  },
});
