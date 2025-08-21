import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";

import Header from "@/components/Header";
import CustomModal from "@/components/ProfileModal";
import styles from "./styles";
import { CameraIcon, LogOutIcon } from "@/assets/Icons/Index";
import useProfileBinding from "./binding";
import { ICON_SIZES, WINDOW_WIDTH } from "@/constants/Global";
import { Colors } from "@/constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const {
    translate,
    modalVisible,
    logOutModal,
    images,
    profileOptions,
    logoutOptions,
    setModalVisible,
    setLogOutModal,
    router,
    isLoggingOut,
    logoutError,
  } = useProfileBinding();

  return (
    <SafeAreaView style={styles.container}>
      <Header title={translate("title")} onBackPress={() => router.back()} />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileSection}>
          <Image
            source={require("../../assets/images/profileImage.png")}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>{translate("profileName")}</Text>

          <TouchableOpacity
            style={styles.changePictureButton}
            onPress={() => setModalVisible(true)}
          >
            <CameraIcon
              width={ICON_SIZES.medium}
              height={ICON_SIZES.medium}
              color={Colors.textTwo}
            />
            <Text style={styles.changePictureText}>
              {translate("changePicture")}
            </Text>
          </TouchableOpacity>
        </View>

        <CustomModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          title={translate("pictureTitle")}
          height={WINDOW_WIDTH * 0.4}
          options={profileOptions}
        />

        <CustomModal
          visible={logOutModal}
          onClose={() => setLogOutModal(false)}
          title={translate("logoutTitle")}
          optionsDirection="column"
          optionTextStyle={{ fontWeight: "500", textAlign: "center" }}
          optionStyle={styles.logOutModal}
          height={WINDOW_WIDTH * 0.58}
          options={logoutOptions}
          subTitle
        />

        <View style={styles.aboutSection}>
          <View style={styles.aboutHeader}>
            <Text style={styles.aboutTitle}>{translate("about")}</Text>
            <TouchableOpacity
              onPress={() => router.navigate("/About")}
              style={styles.editButtonContainer}
            >
              <Text style={styles.editButton}>{translate("edit")}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.aboutText}>{translate("aboutText")}</Text>
        </View>

        <View style={styles.signOutSection}>
          <TouchableOpacity
            onPress={() => setLogOutModal(true)}
            style={styles.signOutButton}
          >
            <LogOutIcon width={ICON_SIZES.mini} height={ICON_SIZES.mini} />
            <Text style={styles.signOutText}>{translate("signOut")}</Text>
          </TouchableOpacity>
          <Text style={styles.versionText}>
            {translate("appVersion", { version: "1.2.4" })}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
