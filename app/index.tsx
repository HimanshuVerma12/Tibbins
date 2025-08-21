import React from "react";
import { Redirect } from "expo-router";
import useAuthStore from "@/process/Stores/AuthStore";

export default function Index() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const hydrated = useAuthStore((state) => state.hydrated);

  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  } else {
    return <Redirect href="/Login" />;
  }
}
