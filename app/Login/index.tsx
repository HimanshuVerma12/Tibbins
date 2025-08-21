import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import { Formik } from "formik";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  initialValues,
  validationSchema,
  useLoginBinding,
  EyeIcon,
} from "./binding";
import LoginStyles from "./styles";
import { Colors } from "@/constants/Colors";
import { WINDOW_WIDTH } from "@/constants/Global";


const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { handleLogin, loginMutation } = useLoginBinding();

  return (
    <LinearGradient colors={["#74ebd5", "#ACB6E5"]} style={{ flex: 1 }}>
      <SafeAreaView style={LoginStyles.container}>
      <KeyboardAvoidingView style={{ width: WINDOW_WIDTH }} behavior='padding'>

          <View style={LoginStyles.formContainer}>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleLogin}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                isSubmitting,
                isValid,
              }) => (
                <>
                  <View style={LoginStyles.inputContainer}>
                    <Text style={LoginStyles.label}>Email</Text>
                    <TextInput
                      style={[
                        LoginStyles.input,
                        touched.email && errors.email && LoginStyles.inputError,
                      ]}
                      value={values.email}
                      onChangeText={handleChange("email")}
                      onBlur={handleBlur("email")}
                      placeholder="Enter your email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      editable={!isSubmitting && !loginMutation.isLoading}
                      placeholderTextColor={Colors.textLite}
                    />
                    {touched.email && errors.email && (
                      <Text style={LoginStyles.errorText}>{errors.email}</Text>
                    )}
                  </View>

                  {/* Password Field */}
                  <View style={LoginStyles.inputContainer}>
                    <Text style={LoginStyles.label}>Password</Text>
                    <View style={LoginStyles.passwordContainer}>
                      <TextInput
                        style={[
                          LoginStyles.input,
                          LoginStyles.passwordInput,
                          touched.password &&
                            errors.password &&
                            LoginStyles.inputError,
                        ]}
                        value={values.password}
                        onChangeText={handleChange("password")}
                        onBlur={handleBlur("password")}
                        placeholder="Enter your password"
                        secureTextEntry={!showPassword}
                        editable={!isSubmitting && !loginMutation.isLoading}
                        placeholderTextColor={Colors.textLite}
                      />
                      <EyeIcon
                        visible={showPassword}
                        onPress={() => setShowPassword(!showPassword)}
                      />
                    </View>
                    {touched.password && errors.password && (
                      <Text style={LoginStyles.errorText}>
                        {errors.password}
                      </Text>
                    )}
                  </View>

                  <TouchableOpacity
                    style={[
                      LoginStyles.loginButton,
                      (!isValid ||
                        isSubmitting ||
                        loginMutation.isLoading ||
                        !values.email ||
                        !values.password) &&
                        LoginStyles.loginButtonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={
                      isSubmitting ||
                      loginMutation.isLoading ||
                      !isValid ||
                      !values.email ||
                      !values.password
                    }
                  >
                    <Text style={LoginStyles.loginButtonText}>
                      {isSubmitting || loginMutation.isLoading
                        ? "Logging in..."
                        : "Login"}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </Formik>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default LoginForm;
