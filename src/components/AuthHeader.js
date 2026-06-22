import React from "react";
import { Animated as RNAnimated, Easing, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { palette } from "../themes/theme";
import { styles } from "../styles/styles";

export const AuthHeader = ({ subtitle }) => {
  const fadeAnim = React.useRef(new RNAnimated.Value(0)).current;
  const slideAnim = React.useRef(new RNAnimated.Value(20)).current;

  React.useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      RNAnimated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <RNAnimated.View
      style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
    >
      <LinearGradient
        colors={[palette.darkGreen, palette.green]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Image
          source={require("../../assets/owaste.png")}
          style={{ width: 220, height: 80, resizeMode: "contain" }}
        />
        {subtitle ? (
          <RNAnimated.Text
            style={[styles.headerSubtitle, { opacity: fadeAnim }]}
          >
            {subtitle}
          </RNAnimated.Text>
        ) : null}
      </LinearGradient>
    </RNAnimated.View>
  );
};
