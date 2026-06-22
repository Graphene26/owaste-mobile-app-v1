import React from "react";
import { Animated as RNAnimated, Easing, View } from "react-native";
import { styles } from "../styles/styles";

export const AuthSurface = ({ children }) => {
  const fade = React.useRef(new RNAnimated.Value(0)).current;
  const slide = React.useRef(new RNAnimated.Value(30)).current;

  React.useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(fade, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      RNAnimated.timing(slide, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <RNAnimated.View
      style={[
        styles.surfaceWrap,
        { opacity: fade, transform: [{ translateY: slide }] },
      ]}
    >
      <View style={styles.surface}>{children}</View>
    </RNAnimated.View>
  );
};
