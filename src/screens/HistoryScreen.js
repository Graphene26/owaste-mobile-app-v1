import React from "react";
import { View, TouchableOpacity, FlatList, Dimensions } from "react-native";
import { Text, IconButton } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  withSpring,
} from "react-native-reanimated";
import { RefreshControl } from "react-native";
import { StatCard } from "../components/StatCard";
import { TransactionItem } from "../components/TransactionItem";
import { AuthAPI } from "../services/authService";
import { palette, theme } from "../themes/theme";
import { styles } from "../styles/styles";
import { currencyIDR } from "../utils/helpers";

export function HistoryScreen({ navigation }) {
  const [data, setData] = React.useState([]);
  const [stats, setStats] = React.useState({});
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const scrollY = useSharedValue(0);
  const screenOpacity = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    backgroundColor: theme.colors.background,
    transform: [],
    opacity: 1,
  }));

  const screenAnimatedStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  React.useEffect(() => {
    screenOpacity.value = withSpring(1, { damping: 15, stiffness: 100 });
  }, []);

  const loadData = async () => {
    try {
      const [tx, st] = await Promise.all([
        AuthAPI.getTransactions(),
        AuthAPI.getStats(),
      ]);
      setData(tx);
      setStats(st);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    loadData();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    loadData();
  }, []);

  const statCards = [
    {
      title: "Total Points",
      value: stats.totalPoints,
      icon: "star",
      color: "#FF5722", // Highlighted color for Total Points
    },
    {
      title: "Transactions",
      value: stats.totalTransactions,
      icon: "swap-horizontal",
      color: "#2196F3",
    },
    {
      title: "Total Amount",
      value: currencyIDR(stats.totalAmount),
      icon: "cash",
      color: palette.leaf,
    },
    {
      title: "Items Recycled",
      value: stats.itemsRecycled,
      icon: "recycle",
      color: "#9C27B0",
    },
  ];

  return (
    <Animated.View
      style={[
        { flex: 1, backgroundColor: theme.colors.background },
        screenAnimatedStyle,
      ]}
    >
      <Animated.View style={[styles.dashboardHeader, headerAnimatedStyle]}>
        <LinearGradient
          colors={[palette.darkGreen, palette.green]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.dashboardHeaderGradient}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Riwayat Transaksi</Text>
              <Text style={styles.headerSubtitle}>
                Ringkasan aktivitas daur ulang Anda
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.replace("Login")}
              style={styles.logoutButton}
            >
              <IconButton icon="logout" iconColor={palette.cream} size={20} />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scrollView}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[palette.leaf]}
            tintColor={palette.leaf}
          />
        }
      >
        <View style={styles.statsContainer}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.darkGreen, fontWeight: "800", fontSize: 20 },
            ]}
          >
            Ringkasan
          </Text>
          <FlatList
            data={statCards}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <StatCard
                title={item.title}
                value={item.value}
                icon={item.icon}
                color={item.color}
                index={index}
              />
            )}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            snapToInterval={Dimensions.get("window").width * 0.8 + 16}
            decelerationRate="fast"
          />
        </View>

        <View style={styles.transactionsContainer}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.darkGreen, fontWeight: "800", fontSize: 20 },
            ]}
          >
            Transaksi Terbaru
          </Text>
          {data.map((item, index) => (
            <TransactionItem key={item.id} item={item} index={index} />
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {data.length} transaksi ditemukan
          </Text>
        </View>
      </Animated.ScrollView>
    </Animated.View>
  );
}
