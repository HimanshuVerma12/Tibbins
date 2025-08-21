import { Alert, Platform, Linking } from "react-native";

export const handlePermissionRequest = async (requestMicPermission) => {
  const result = await requestMicPermission();

  if (result?.status === "granted") {
    return true;
  }

  try {
    if (result.status === "denied") {
      Alert.alert(
        "Permission Denied",
        "Microphone access is required for this app to work. Would you like to open settings to enable it?",
        [
          {
            text: "Not Now",
            style: "cancel",
          },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings:");
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  } catch (error) {
    Alert.alert(
      "Error",
      "Failed to request microphone permission. Please try again.",
      [{ text: "OK" }]
    );
  }
};


export const handleCameraPermissionRequest = async (requestCameraPermission) => {
  const result = await requestCameraPermission();

  if (result?.status === "granted") {
    return true;
  }

  try {
    if (result.status === "denied") {
      Alert.alert(
        "Permission Denied",
        "Camera access is required to take photos. Would you like to open settings to enable it?",
        [
          {
            text: "Not Now",
          },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings:");
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  } catch (error) {
    Alert.alert(
      "Error",
      "Failed to request camera permission. Please try again.",
      [{ text: "OK" }]
    );
  }
  
  return false;
};


export const handleMediaLibraryPermissionRequest = async (requestMediaLibraryPermission) => {
  const result = await requestMediaLibraryPermission();

  if (result?.status === "granted") {
    return true;
  }

  try {
    if (result.status === "denied") {
      Alert.alert(
        "Permission Denied",
        "Photo library access is required to select images. Would you like to open settings to enable it?",
        [
          {
            text: "Not Now",
          },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings:");
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  } catch (error) {
    Alert.alert(
      "Error",
      "Failed to request photo library permission. Please try again.",
      [{ text: "OK" }]
    );
  }
  
  return false;
};