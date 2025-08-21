import { useState } from "react";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import { openCamera, openGallery } from "@/components/ImagePicker";
import { CameraIcon, GalleryIcon } from "@/assets/Icons/Index";
import { useLogoutMutation } from "@/process/Api/Services/AuthController";
import LogOutIcon from "@/assets/Icons/LogOut";
import useAuthStore from "@/process/Stores/AuthStore";

export default function useProfileBinding() {
  const router = useRouter();
  const { t: translate } = useTranslation("profile");
  const logoutMutation = useLogoutMutation();

  const [modalVisible, setModalVisible] = useState(false);
  const [logOutModal, setLogOutModal] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const handleCamera = async () => {
    const image = await openCamera();
    if (image) setImages([image.uri]);
  };

  const handleGallery = async () => {
    const assets = await openGallery(true);
    if (assets) setImages(assets.map((a) => a.uri));
  };

  const handleLogout = async () => {
    try {
      setLogOutModal(false);

      await logoutMutation.mutateAsync();
      router.dismissAll(); 
      router.replace("/Login");
    } catch (error) {
      console.error("❌ Profile logout error:", error);
      await useAuthStore.getState().forceLogout();
    }
  };

  const profileOptions = [
    {
      label: translate("camera"),
      icon: CameraIcon,
      onPress: handleCamera,
    },
    {
      label: translate("library"),
      icon: GalleryIcon,
      onPress: handleGallery,
    },
  ];

  const logoutOptions = [
    {
      label: logoutMutation.isPending ? "Logging out..." : "Log out",
      icon: LogOutIcon,
      onPress: handleLogout,
      style: {
        backgroundColor: logoutMutation.isPending ? "#cccccc" : "#1E3A8A",
        opacity: logoutMutation.isPending ? 0.7 : 1,
      },
      textStyle: { color: "#FAFAFA" },
      iconColor: "#FAFAFA",
      disabled: logoutMutation.isPending,
    },
    {
      label: "Cancel",
      onPress: () => {
        console.log("Cancel logout");
        setLogOutModal(false);
      },
      disabled: logoutMutation.isPending,
    },
  ];

  return {
    translate,
    modalVisible,
    logOutModal,
    images,
    profileOptions,
    logoutOptions,
    setModalVisible,
    setLogOutModal,
    router,
    isLoggingOut: logoutMutation.isPending,
    logoutError: logoutMutation.error,
  };
}
