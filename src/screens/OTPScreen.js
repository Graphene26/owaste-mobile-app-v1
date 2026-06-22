import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Text, Button, Snackbar, IconButton } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { OTPInput6 } from "../components/OTPInput6";
import { AuthAPI } from "../services/authService";
import { palette, theme } from "../themes/theme";
import { styles } from "../styles/styles";

export function OTPScreen({ navigation, route }) {
  const { email } = route.params || {};
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [msg, setMsg] = React.useState("");

  const onVerify = async () => {
    setMsg("");
    setLoading(true);
    try {
      await AuthAPI.verifyEmailOTP({ email, code });
      setMsg("Verifikasi berhasil. Silakan login.");
      setTimeout(() => navigation.replace("Login"), 800);
    } catch (e) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  };

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Simplified Header */}
      <View style={styles.otpHeader}>
        <LinearGradient
          colors={[palette.darkGreen, palette.green]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.otpHeaderGradient}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <IconButton icon="arrow-left" iconColor={palette.cream} size={24} />
          </TouchableOpacity>
          <Text style={styles.otpHeaderTitle}>Verifikasi OTP</Text>
        </LinearGradient>
      </View>

      {/* Simplified Content */}
      <View style={styles.otpContent}>
        <View style={styles.otpCard}>
          <Text style={styles.otpTitle}>Masukkan Kode OTP</Text>
          <Text style={styles.otpSubtitle}>
            Kode 6 digit dikirim ke{"\n"}
            {email}
          </Text>

          <View style={styles.otpInputContainer}>
            <OTPInput6 value={code} onChange={setCode} autoFocus />
          </View>

          <Animated.View style={[animatedStyle, { marginTop: 24 }]}>
            <Button
              mode="contained"
              onPress={onVerify}
              loading={loading}
              style={styles.btnPrimary}
              buttonColor={palette.leaf}
              textColor={palette.cream}
              onPressIn={() => (scale.value = withSpring(0.96))}
              onPressOut={() => (scale.value = withSpring(1))}
              icon="check-circle"
            >
              Verifikasi
            </Button>
          </Animated.View>

          <Button
            mode="text"
            onPress={async () => {
              const { code: c } = await AuthAPI.sendEmailOTP({ email });
              setMsg(`OTP baru terkirim. (mock: ${c})`);
            }}
            textColor={palette.green}
            style={{ marginTop: 16 }}
            icon="reload"
          >
            Kirim Ulang OTP
          </Button>
        </View>
      </View>

      <Snackbar
        visible={!!msg}
        onDismiss={() => setMsg("")}
        duration={1800}
        style={{ backgroundColor: palette.green }}
        theme={{
          colors: {
            onSurface: palette.cream, // White text color
            surface: palette.green,
          },
        }}
        action={{
          label: "Tutup",
          labelStyle: { color: palette.cream }, // White action button text
          onPress: () => setMsg(""),
        }}
      >
        {msg}
      </Snackbar>
    </View>
  );
}
