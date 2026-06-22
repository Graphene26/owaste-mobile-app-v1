import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Avatar } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  interpolate,
} from "react-native-reanimated";
import { palette } from "../themes/theme";
import { styles } from "../styles/styles";
import { formatDate, currencyIDR } from "../utils/helpers";

export const TransactionItem = ({ item, index }) => {
  const animatedValue = useSharedValue(0);
  const pressValue = useSharedValue(1);

  React.useEffect(() => {
    animatedValue.value = withDelay(
      index * 120,
      withSpring(1, { damping: 14, stiffness: 110 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
      transform: [
        { translateY: interpolate(animatedValue.value, [0, 1], [30, 0]) },
        { scale: pressValue.value },
      ],
    };
  });

  const handlePressIn = () => {
    pressValue.value = withSpring(0.95, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    pressValue.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const getStatusColor = (status) => {
    if (status === "Converted to e-wallet") return palette.leaf;
    if (status === "Pending") return "#FF9800";
    return palette.green;
  };

  const getIcon = (type) => {
    if (type === "PET Bottle") return "bottle-tonic";
    if (type === "Aluminum Can") return "can";
    if (type === "Paper") return "file-document";
    if (type === "Glass") return "glass-mug";
    return "recycle";
  };

  return (
    <Animated.View style={[animatedStyle]}>
      <TouchableOpacity
        style={styles.transactionItem}
        activeOpacity={0.7}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <View style={styles.transactionIcon}>
          <Avatar.Icon
            size={40}
            icon={getIcon(item.type)}
            style={{ backgroundColor: palette.lightGreen }}
            color={palette.green}
          />
        </View>
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionType}>{item.type}</Text>
          <Text style={styles.transactionDate}>{formatDate(item.date)}</Text>
          <View style={styles.transactionMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Items:</Text>
              <Text style={styles.metaValue}>{item.items}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Points:</Text>
              <Text style={[styles.metaValue, { color: palette.leaf }]}>
                {item.points}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Amount:</Text>
              <Text style={[styles.metaValue, { color: palette.leaf }]}>
                {currencyIDR(item.amount)}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + "20" },
          ]}
        >
          <Text
            style={[styles.statusText, { color: getStatusColor(item.status) }]}
          >
            {item.status}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};
