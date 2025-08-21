import {
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useRouter } from "expo-router";
import Header from "@/components/Header";
import React, { useEffect, useRef, useState } from "react";

import { Colors } from "@/constants/Colors";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import { KEYBOARD_VERTICAL_OFFSET } from "@/constants/Global";

import styles from "./styles";

const AboutMeEditScreen = () => {
  const router = useRouter();
  const { t: translate } = useTranslation('about');
  const [aboutText, setAboutText] = useState(translate("initialText"));
  const textInputRef = useRef<TextInput>(null);

  useEffect(() => {
    textInputRef.current?.focus();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={KEYBOARD_VERTICAL_OFFSET}
        >
          <Header title={translate("title")} onBackPress={() => router.back()} />

          <View style={styles.textInputContainer}>
            <TextInput
              ref={textInputRef}
              style={styles.textInput}
              value={aboutText}
              onChangeText={setAboutText}
              multiline
              textAlignVertical="top"
              placeholder={translate("placeholder")}
              placeholderTextColor={Colors.placeholderTextColor}
              scrollEnabled
            />
          </View>

          <Text style={styles.characterCount}>
            {translate("charLimit")}
          </Text>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default AboutMeEditScreen;
