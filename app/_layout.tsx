import "event-target-polyfill";
if (__DEV__) {
  require("../ReactotronConfig");
}

import "react-native-reanimated";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "@/process/i18n";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RealtimeTranscriptionProvider } from "@speechmatics/real-time-client-react";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: 3,
        staleTime: 5 * 60 * 1000,
      }
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <RealtimeTranscriptionProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="Login/index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="Profile/index"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DraftActivities/index"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="About/index" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="dark" backgroundColor="#FFFFFF" />
          <Toast
            position="top"
            topOffset={60} 
          />
        </RealtimeTranscriptionProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
