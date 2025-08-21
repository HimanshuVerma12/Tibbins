import { Alert } from "react-native";

export const handleApiError = (error, fallbackMessage = "Something went wrong") => {
  const message = error?.response?.data?.message || fallbackMessage;
  Alert.alert("Error", message);
  console.error("API Error:", error);
};
