import React from "react";
import { View } from "react-native";
import { Text, TextInput, Button, Snackbar } from "react-native-paper";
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

export function LoginScreen({ navigation }) {
  const [email, setEmail] = React.useState("demo@owaste.app");
  const [password, setPassword] = React.useState("123456");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [isFocused, setIsFocused] = React.useState({});

  const onSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await AuthAPI.login({ email, password });
      navigation.replace("History", { token: res.token, email });
    } catch (e) {
      setError(e.message);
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
      <AuthHeader subtitle="Kelola sampah jadi nilai" />
      <AuthSurface>
        <Text variant="headlineSmall" style={styles.title}>
          Masuk
        </Text>
        <Text style={styles.subtitle}>Selamat datang kembali 👋</Text>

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
            onPress={onSubmit}
            loading={loading}
            style={styles.btnPrimary}
            buttonColor={palette.leaf}
            textColor={palette.cream}
            onPressIn={() => (scale.value = withSpring(0.96))}
            onPressOut={() => (scale.value = withSpring(1))}
            icon="login"
          >
            Login
          </Button>
        </Animated.View>

        <Button
          mode="text"
          onPress={() => navigation.navigate("Register")}
          textColor={palette.green}
          style={{ marginTop: 16 }}
          icon="account-plus"
        >
          Belum punya akun? Daftar
        </Button>
      </AuthSurface>

      <Snackbar
        visible={!!error}
        onDismiss={() => setError("")}
        duration={1800}
        style={{ backgroundColor: palette.green }}
        action={{
          label: "Tutup",
          onPress: () => setError(""),
        }}
      >
        {error}
      </Snackbar>
    </View>
  );
}
