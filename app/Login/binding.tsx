import React from "react";
import * as Yup from "yup";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { useLoginMutation } from "@/process/Api/Services/AuthController";

export const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(9, "Password must be more than 8 characters")
    .required("Password is required"),
});

export const initialValues = {
  email: "",
  password: "",
};

export const EyeIcon = ({ visible, onPress }: { visible: boolean; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} style={{ position: "absolute", right: 12, padding: 8 }}>
    <Ionicons name={visible ? "eye" : "eye-off"} size={20} color="#666" />
  </TouchableOpacity>
);

export const useLoginBinding = () => {
  const router = useRouter();
  const loginMutation = useLoginMutation();

  const handleLogin = async (values: { email: string; password: string }, { setSubmitting, resetForm }) => {
    try {
      await loginMutation.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      });
      resetForm();
      router.replace("/(tabs)");
    } catch (error) {
      console.error("❌ Login failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return { handleLogin, loginMutation };
};
