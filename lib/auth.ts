import { createSpeechmaticsJWT } from "@speechmatics/auth";

export async function getJWT() {
  const EXPO_PUBLIC_SPEECHMATICS_API_KEY =
    process.env.EXPO_PUBLIC_SPEECHMATICS_API_KEY;
  const apiKey = EXPO_PUBLIC_SPEECHMATICS_API_KEY;

  if (!apiKey) {
    throw new Error("API key is required.");
  }
  return await createSpeechmaticsJWT({
    type: "rt",
    apiKey,
    ttl: 60, 
  });
}
