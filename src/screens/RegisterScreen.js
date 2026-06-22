import React from "react";
import { View } from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { AuthHeader } from "../components/AuthHeader";
import { AuthSurface } from "../components/AuthSurface";
import { AuthAPI } from "../services/authService";
import { palette, theme } from "../themes/theme";
import { styles } from "../styles/styles";

export function RegisterScreen({ navigation }) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [hintOTP, setHintOTP] = React.useState("");
  const [isFocused, setIsFocused] = React.useState({});

  const onRegister = async () => {
    setHintOTP("");
    setLoading(true);
    try {
      await AuthAPI.register({ email, password });
      const { code } = await AuthAPI.sendEmailOTP({ email });
      setHintOTP(`OTP (mock): ${code}`);
      navigation.navigate("OTP", { email });
    } catch (e) {
      setHintOTP(e.message);
    } finally {
      setLoading(false);
    }
  };

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleFocus = (field) => {
    setIsFocused({ ...isFocused, [field]: true });
  };

  const handleBlur = (field) => {
    setIsFocused({ ...isFocused, [field]: false });
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <AuthHeader subtitle="Mulai daur ulang lebih mudah" />
      <AuthSurface>
        <Text variant="headlineSmall" style={styles.title}>
          Daftar
        </Text>
        <Text style={styles.subtitle}>Buat akun baru O'Waste</Text>

        <Animated.View
          style={[
            styles.inputContainer,
            isFocused.email && styles.inputContainerFocused,
          ]}
        >
          <TextInput
            mode="flat"
            label="Email"
            value={email}
            onChangeText={setEmail}
            onFocus={() => handleFocus("email")}
            onBlur={() => handleBlur("email")}
            keyboardType="email-address"
            autoCapitalize="none"
            left={
              <TextInput.Icon
                icon="email-outline"
                color={isFocused.email ? palette.leaf : palette.line}
              />
            }
            style={styles.input}
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            theme={{ colors: { primary: palette.leaf } }}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.inputContainer,
            isFocused.password && styles.inputContainerFocused,
          ]}
        >
          <TextInput
            mode="flat"
            label="Password"
            value={password}
            onChangeText={setPassword}
            onFocus={() => handleFocus("password")}
            onBlur={() => handleBlur("password")}
            secureTextEntry
            left={
              <TextInput.Icon
                icon="lock-outline"
                color={isFocused.password ? palette.leaf : palette.line}
              />
            }
            style={styles.input}
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            theme={{ colors: { primary: palette.leaf } }}
          />
        </Animated.View>

        <Animated.View style={animatedStyle}>
          <Button
            mode="contained"
            onPress={onRegister}
            loading={loading}
            style={styles.btnPrimary}
            buttonColor={palette.leaf}
            textColor={palette.cream}
            onPressIn={() => (scale.value = withSpring(0.96))}
            onPressOut={() => (scale.value = withSpring(1))}
            icon="email-send"
          >
            Register & Kirim OTP
          </Button>
        </Animated.View>

        {hintOTP ? (
          <Text
            style={{
              marginTop: 10,
              color: palette.green,
              opacity: 0.9,
              textAlign: "center",
            }}
          >
            {hintOTP}
          </Text>
        ) : null}

        <Button
          mode="text"
          onPress={() => navigation.goBack()}
          textColor={palette.green}
          style={{ marginTop: 16 }}
          icon="arrow-left"
        >
          Sudah punya akun? Login
        </Button>
      </AuthSurface>
    </View>
  );
}
