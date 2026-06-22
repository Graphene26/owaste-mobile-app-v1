import React from "react";
import { Animated as RNAnimated, Easing } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { OTPScreen } from "../screens/OTPScreen";
import { HistoryScreen } from "../screens/HistoryScreen";
import { theme } from "../themes/theme";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const mount = React.useRef(new RNAnimated.Value(0)).current;
  React.useEffect(() => {
    RNAnimated.timing(mount, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);
  return (
    <PaperProvider theme={theme}>
      <RNAnimated.View style={{ flex: 1, opacity: mount }}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              animation: "fade_from_bottom",
              contentStyle: { backgroundColor: theme.colors.background },
            }}
          >
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen name="History" component={HistoryScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </RNAnimated.View>
    </PaperProvider>
  );
}
