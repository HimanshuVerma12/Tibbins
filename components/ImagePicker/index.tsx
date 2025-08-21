import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";
import {
  handleCameraPermissionRequest,
  handleMediaLibraryPermissionRequest,
} from "../Permissions";

export const openCamera = async () => {
  const permissionGranted = await handleCameraPermissionRequest(
    ImagePicker.requestCameraPermissionsAsync
  );

  if (!permissionGranted) return null;

  try {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      return result.assets[0]; // Return a single asset
    }
  } catch (error) {
    Alert.alert("Error", "Failed to take photo");
    console.error("Camera error:", error);
  }

  return null;
};

export const openGallery = async (multiple = false) => {
  const permissionGranted = await handleMediaLibraryPermissionRequest(
    ImagePicker.requestMediaLibraryPermissionsAsync
  );

  if (!permissionGranted) return null;

  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: multiple,
      mediaTypes: ["images"],
      allowsEditing: !multiple, // cannot edit when multiple selection is true
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      return result.assets; // Return an array of selected assets
    }
  } catch (error) {
    Alert.alert("Error", "Failed to select image");
    console.error("Gallery picker error:", error);
  }

  return null;
};
