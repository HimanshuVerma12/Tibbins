import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, PanResponder } from "react-native";
import {
  initialize as initializeAudio,
  toggleRecording,
  useExpoTwoWayAudioEventListener,
} from "@speechmatics/expo-two-way-audio";
import {
  useRealtimeEventListener,
  useRealtimeTranscription,
} from "@speechmatics/real-time-client-react";
import { useTranscriptionMutation } from "@/process/Api/Services/AuthController";
import { useClassActivities } from "@/process/Api/Services/ServiceController";
import { getJWT } from "@/lib/auth";
import useAuthStore from "@/process/Stores/AuthStore";
import { useTranslation } from "react-i18next";

const BAR_COUNT = 20;
const MIN_RECORDING_DURATION = 3;

export function useRecorderBindings({ visible, setShowWarning }) {
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const transcriptRef = useRef("");

  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);
  const isMountedRef = useRef(true);
  const isStartingRef = useRef(false); 
  const sessionStartedRef = useRef(false);  

  const [audioInitialized, setAudioInitialized] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [record, setRecords] = useState([]);
  const [endTranscript, setEndTranscript] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const { t: translate } = useTranslation("common");


  const { mutate } = useTranscriptionMutation();
  const homeScreenLoader = useAuthStore((state) => state.setHomeScreenLoading);
  const { refetch: classActivities } = useClassActivities();

  const cleanup = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    transcriptRef.current = "";
    startTimeRef.current = null;
    isStartingRef.current = false;
    sessionStartedRef.current = false;
    setSeconds(0);
    setTranscript("");
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cleanup();
    };
  }, [cleanup]);

  const handleTranscribe = useCallback(async () => {
    const currentTranscript = transcriptRef.current.trim();
    if (currentTranscript) {
      try {
        mutate(currentTranscript);
        homeScreenLoader(true);
        setTimeout(() => {
          classActivities();
          homeScreenLoader(false);
        }, 7600);
      } catch (error) {
        console.error("Error submitting transcription:", error);
      }
    }
  }, [mutate, homeScreenLoader, classActivities]);

  const animatedValues = useRef(
    [...Array(BAR_COUNT)].map(() => new Animated.Value(5))
  ).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 5,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dx < 0) translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -100) {
          Animated.timing(translateX, {
            toValue: -120,
            duration: 200,
            useNativeDriver: true,
          }).start(() => handleTranscribe());
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const {
    sessionId,
    socketState,
    sendAudio,
    startTranscription,
    stopTranscription,
  } = useRealtimeTranscription();

  useEffect(() => {
    (async () => {
      try {
        await initializeAudio();
        if (isMountedRef.current) setAudioInitialized(true);
      } catch (error) {
        console.error("Error initializing audio:", error);
      }
    })();
  }, []);

  useEffect(() => {
    if (!audioInitialized) return;
    const handleVisibilityChange = async () => {
      if (visible && !isRecording && !isStartingRef.current) await startSession();
      else if (!visible && isRecording) {
        // If modal is closing, stop everything regardless of state
        if (isStartingRef.current) {
          // Cancel the starting process
          isStartingRef.current = false;
        }
        if (isRecording || sessionStartedRef.current) {
          await stopSession();
        }
      }
    };
    handleVisibilityChange();
  }, [visible, audioInitialized,isRecording]);

  useEffect(() => {
    const targetScale = visible ? 1 : 0.3;
    scaleAnim.setValue(visible ? 0.3 : 1);
    Animated.spring(scaleAnim, {
      toValue: targetScale,
      useNativeDriver: true,
      friction: 8,
      tension: 30,
    }).start();
  }, [visible]);

  const startSession = useCallback(async () => {
    if (isRecording || !isMountedRef.current) return;
    try {
      const jwt = await getJWT();
      await startTranscription(jwt, {
        transcription_config: {
          language: "en",
          operating_point: "enhanced",
          max_delay: 2,
        },
        audio_format: {
          type: "raw",
          encoding: "pcm_s16le",
          sample_rate: 16000,
        },
      });
      startTimeRef.current = Date.now();
      setIsRecording(true);
      setSeconds(0);
      intervalRef.current = setInterval(() => {
        if (isMountedRef.current && startTimeRef.current) {
          const elapsed = Math.floor(
            (Date.now() - startTimeRef.current) / 1000
          );
          setSeconds(elapsed);
        }
      }, 1000);
      await toggleRecording(true);
    } catch (error) {
      console.error("Error starting session:", error);
      if (isMountedRef.current) {
        setIsRecording(false);
        cleanup();
      }
    }
  }, [startTranscription, isRecording, cleanup]);

  const stopSession = useCallback(async () => {
    if (!isRecording || !isMountedRef.current) return;
    try {
      const actualDuration = startTimeRef.current
        ? Math.floor((Date.now() - startTimeRef.current) / 1000)
        : seconds;
      if (intervalRef.current) clearInterval(intervalRef.current);
      await toggleRecording(false);
      await stopTranscription();
      setIsRecording(false);
      setShowWarning(false);
      const finalTranscript = transcriptRef.current.trim();
      if (actualDuration < MIN_RECORDING_DURATION) {
        setShowWarning(true);
        setTimeout(() => {
          if (isMountedRef.current) setShowWarning(false);
        }, 2500);
        cleanup();
        return;
      }
      if (finalTranscript && isMountedRef.current) {
        setRecords((prev) => [
          ...prev,
          {
            id: `${Date.now()}`,
            name: "Liam Johnson",
            status: "DRAFT",
            message: finalTranscript,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            image: "https://placehold.co/40",
          },
        ]);
        await handleTranscribe();
      }
      cleanup();
    } catch (error) {
      console.error("Error stopping session:", error);
      if (isMountedRef.current) {
        setIsRecording(false);
        cleanup();
      }
    }
  }, [stopTranscription, isRecording, seconds, cleanup, handleTranscribe]);

  useExpoTwoWayAudioEventListener(
    "onInputVolumeLevelData",
    useCallback(
      (event) => {
        if (!isRecording) return;
        const volume = Math.min(1, event.data);
        animatedValues.forEach((animatedValue) => {
          const height = volume * (20 + Math.random() * 60);
          Animated.timing(animatedValue, {
            toValue: height,
            duration: 100,
            useNativeDriver: false,
          }).start();
        });
      },
      [isRecording]
    )
  );

  useExpoTwoWayAudioEventListener(
    "onMicrophoneData",
    useCallback(
      (event) => {
        if (isRecording && isMountedRef.current) {
          sendAudio(event.data.buffer);
        }
      },
      [isRecording, sendAudio]
    )
  );

  useRealtimeEventListener(
    "receiveMessage",
    useCallback(({ data }) => {
      if (data.message === "AddTranscript" && isMountedRef.current) {
        const newTranscript = transcriptRef.current + data.metadata.transcript;
        transcriptRef.current = newTranscript;
        setTranscript(newTranscript);
      }
      if (data.message === "EndOfTranscript" && isMountedRef.current) {
        setEndTranscript(true);
      }
    }, [])
  );

  return {
    audioInitialized,
    scaleAnim,
    translateX,
    panResponder,
    animatedValues,
    isRecording,
    handleAudio: () => (isRecording ? stopSession() : startSession()),
    transcript,
    seconds,
    socketState,
    translate
  };
}
