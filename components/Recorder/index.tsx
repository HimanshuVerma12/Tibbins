import "event-target-polyfill";
import {
  Animated,
  Button,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import moment from "moment";
import { Colors } from "@/constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import { useRecorderBindings } from "./RecorderBinding";
import { ICON_SIZES, WINDOW_WIDTH } from "@/constants/Global";
import { MicIcon, TapIcon, TrashIcon } from "@/assets/Icons/Index";

import styles from "./styles";

const formatTime = (totalSeconds) => {
  return moment.utc(totalSeconds * 1000).format("mm:ss");
};

const MODAL_HEIGHT = WINDOW_WIDTH * 0.8;

const Recorder = ({ visible, onClose, setShowWarning }) => {
  const {
    audioInitialized,
    scaleAnim,
    translateX,
    panResponder,
    animatedValues,
    isRecording,
    handleAudio,
    transcript,
    seconds,
    socketState,
    translate
  } = useRecorderBindings({ visible, setShowWarning });

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View
          style={[
            styles.modalContent,
            {
              transform: [
                { translateY: MODAL_HEIGHT / 2 },
                { scale: scaleAnim },
                { translateY: -MODAL_HEIGHT / 2 },
              ],
            },
          ]}
        >
          {/* {!!socketState && <Text>{"Socket state: " + socketState}</Text>} */}
          <Text style={styles.timerText}>{formatTime(seconds)}</Text>

          <View style={styles.waveContainer}>
            {animatedValues.map((val, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.bar,
                  {
                    height: val,
                    backgroundColor: Colors.wave,
                    opacity: 0.3 + (index % 5) * 0.1,
                  },
                ]}
              />
            ))}
          </View>

          <Text style={styles.releaseText}>
            <TapIcon size={ICON_SIZES.mini} /> {translate('Release')}
          </Text>

          <View style={styles.container}>
            <TouchableOpacity>
              <LinearGradient
                colors={[Colors.textOne, Colors.white]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientBorder}
              >
                <View style={styles.innerButton}>
                  <TrashIcon size={ICON_SIZES.medium} />
                  <Text style={styles.text}>{translate("Slide")}</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <Animated.View
              {...panResponder.panHandlers}
              style={[{ transform: [{ translateX }] }]}
            >
              <TouchableOpacity style={styles.micButton} onPress={handleAudio}>
                <MicIcon />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default Recorder;
