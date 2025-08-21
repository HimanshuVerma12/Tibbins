import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ButtonComponent from "../Button";
import EmptyScreenIcon from "@/assets/Icons/EmptyScreen";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyScreenStyles from "./styles";
import { useTranslation } from "react-i18next";

export default function EmptyScreen() {
  const router = useRouter();
  const { t: translate } = useTranslation("common");

  return (
    <SafeAreaView style={EmptyScreenStyles.container}>
      <View style={EmptyScreenStyles.content}>
        <View style={EmptyScreenStyles.centerContent}>
          <EmptyScreenIcon style={EmptyScreenStyles.icon} />
          <Text style={EmptyScreenStyles.text}>
            {translate("EmptyScreen.EmptyText")}
          </Text>
        </View>
        <ButtonComponent
          title="Done"
          style={{ alignSelf: "flex-end" }}
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
  );
}
