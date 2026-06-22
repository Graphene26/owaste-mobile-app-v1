import React from "react";
import {
  Animated as RNAnimated,
  View,
  TextInput as RNTextInput,
} from "react-native";
import { palette } from "../themes/theme";
import { styles } from "../styles/styles";

export function OTPInput6({ value, onChange, autoFocus }) {
  const [digits, setDigits] = React.useState(
    (value || "").split("").slice(0, 6)
  );
  const refs = React.useRef([...Array(6)].map(() => React.createRef()));
  const animatedValues = React.useRef(
    [...Array(6)].map(() => new RNAnimated.Value(1))
  ).current;

  React.useEffect(() => {
    onChange && onChange(digits.join(""));
  }, [digits]);

  React.useEffect(() => {
    if (autoFocus && refs.current[0]?.current) refs.current[0].current.focus();
  }, [autoFocus]);

  const animateCell = (index) => {
    animatedValues[index].setValue(0.9);
    RNAnimated.spring(animatedValues[index], {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const setAt = (idx, char) => {
    const arr = [...digits];
    arr[idx] = char.replace(/\D/g, "").slice(-1) || "";
    setDigits(arr);
    if (char && idx < 5) {
      animateCell(idx);
      setTimeout(() => refs.current[idx + 1]?.current?.focus(), 100);
    }
  };

  const onKeyPress = (e, idx) => {
    if (e.nativeEvent.key === "Backspace" && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.current?.focus();
    }
  };

  const onFocus = (idx) => {
    animateCell(idx);
  };

  return (
    <View style={styles.otpRow}>
      {Array.from({ length: 6 }).map((_, i) => (
        <RNAnimated.View
          key={i}
          style={{
            transform: [{ scale: animatedValues[i] }],
            marginHorizontal: 4,
          }}
        >
          <RNTextInput
            ref={refs.current[i]}
            value={digits[i] || ""}
            onChangeText={(t) => setAt(i, t)}
            onKeyPress={(e) => onKeyPress(e, i)}
            onFocus={() => onFocus(i)}
            keyboardType="number-pad"
            maxLength={1}
            style={styles.otpCell}
            placeholder="•"
            placeholderTextColor="#9FB9A4"
            selectionColor={palette.leaf}
            returnKeyType={i === 5 ? "done" : "next"}
          />
        </RNAnimated.View>
      ))}
    </View>
  );
}
