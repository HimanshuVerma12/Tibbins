import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import ButtonStyles from './styles';

const ButtonComponent = ({ title, onPress, style, textStyle }) => {
  return (
    <TouchableOpacity style={[ButtonStyles.button, style]} onPress={onPress} activeOpacity={0.8}>
      <Text style={[ButtonStyles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ButtonComponent;
