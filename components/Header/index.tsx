import React from "react";
import ArrowBackIcon from "@/assets/Icons/ArrowBack";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";

import HeaderStyles from "./styles";

const Header = ({ title, onBackPress }) => {
  return (
    <SafeAreaView style={HeaderStyles.header}>
      <TouchableOpacity onPress={onBackPress} style={HeaderStyles.backButton}>
        <ArrowBackIcon height={21} width={21}  />
      </TouchableOpacity>
      <Text style={HeaderStyles.headerTitle}>{title}</Text>
      <View style={HeaderStyles.placeholder} />
    </SafeAreaView>
  );
};

export default Header;

