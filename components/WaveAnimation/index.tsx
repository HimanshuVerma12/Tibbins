import { Animated, Dimensions } from "react-native";
import React, { useEffect, useRef, useState } from "react";

const { width } = Dimensions.get("screen");

interface WaveAnimationProps {
  isVisible: boolean;
  itemStatus: string;
  swipeValue: number;
  onAnimationComplete?: () => void;
}

const WaveAnimation: React.FC<WaveAnimationProps> = ({
  isVisible,
  itemStatus,
  swipeValue,
  onAnimationComplete,
}) => {
  const waveAnimation = useRef(new Animated.Value(0)).current;
  const opacityAnimation = useRef(new Animated.Value(0)).current;
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
      opacityAnimation.setValue(0.8);
      waveAnimation.setValue(0);

      Animated.parallel([
        Animated.timing(waveAnimation, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnimation, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setHasAnimated(false);
        onAnimationComplete?.();
      });
    }
  }, [isVisible, hasAnimated]);

  useEffect(() => {
    if (!isVisible) {
      setHasAnimated(false);
      waveAnimation.setValue(0);
      opacityAnimation.setValue(0);
    }
  }, [isVisible]);

  const waveTranslateX = waveAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-width , width * 0.01],
  });

  const waveOpacity = opacityAnimation.interpolate({
    inputRange: [0, 0.3, 0.7, 1],
    outputRange: [0, 0.8, 0.8, 0],
  });

  if (!isVisible) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: waveOpacity,
        zIndex: 1,
        overflow: "hidden",
        width: width
      }}
    >
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(34, 197, 94, 0.7)",
          transform: [{ translateX: waveTranslateX }],
          width: width,
        }}
      />
    </Animated.View>
  );
};

export default WaveAnimation;
