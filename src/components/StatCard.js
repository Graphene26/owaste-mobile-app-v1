import React from "react";
import { View, Text } from "react-native";
import { IconButton } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  interpolate,
} from "react-native-reanimated";
import { styles } from "../styles/styles";

export const StatCard = ({ title, value, icon, color, index }) => {
  const animatedValue = useSharedValue(0);

  React.useEffect(() => {
    animatedValue.value = withDelay(
      index * 150,
      withSpring(1, { damping: 12, stiffness: 120 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
      transform: [
        { scale: animatedValue.value },
        { rotate: `${interpolate(animatedValue.value, [0, 1], [-5, 0])}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[styles.statCard, animatedStyle]}>
      <View style={styles.statContent}>
        <View>
          <Text style={[styles.statValue, { color: color }]}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </View>
        <View
          style={[
            styles.statIcon,
            { backgroundColor: color + "40", padding: 4 },
          ]}
        >
          <IconButton icon={icon} iconColor={color} size={24} />
        </View>
      </View>
    </Animated.View>
  );
};
