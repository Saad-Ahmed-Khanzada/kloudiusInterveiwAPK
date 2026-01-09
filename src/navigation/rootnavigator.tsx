import React from 'react';
import {
  DefaultTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {useAuth} from '../hooks/useauth';
import {useTheme} from '../hooks/usetheme';
import type {AppStackParamList, AuthStackParamList} from './types';
import {LoginScreen} from '../screens/login';
import {SignupScreen} from '../screens/signup';
import {HomeScreen} from '../screens/home';
import {SplashScreen} from '../screens/splash';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

function buildNavigationTheme(themeColors: ReturnType<typeof useTheme>['colors'], isDark: boolean): NavigationTheme {
  return {
    dark: isDark,
    colors: {
      primary: themeColors.primary,
      background: themeColors.background,
      card: themeColors.surface,
      text: themeColors.text,
      border: themeColors.border,
      notification: themeColors.primary,
    },
    fonts: DefaultTheme.fonts,
  };
}

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{headerShown: false}}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Signup" component={SignupScreen} />
    </AuthStack.Navigator>
  );
}

function AppNavigator() {
  return (
    <AppStack.Navigator screenOptions={{headerShown: false}}>
      <AppStack.Screen name="Home" component={HomeScreen} />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  const {status, isAuthenticated} = useAuth();
  const {colors: themeColors, isDark} = useTheme();
  const navigationTheme = React.useMemo(
    () => buildNavigationTheme(themeColors, isDark),
    [isDark, themeColors],
  );
  const [isSplashVisible, setIsSplashVisible] = React.useState(true);
  const prevIsAuthenticated = React.useRef<boolean>(isAuthenticated);

  React.useEffect(() => {
    const id = setTimeout(() => setIsSplashVisible(false), 1100);
    return () => clearTimeout(id);
  }, []);

  React.useEffect(() => {
    const justLoggedIn = !prevIsAuthenticated.current && isAuthenticated;
    prevIsAuthenticated.current = isAuthenticated;
    if (!justLoggedIn) {
      return;
    }

    setIsSplashVisible(true);
    const id = setTimeout(() => setIsSplashVisible(false), 800);
    return () => clearTimeout(id);
  }, [isAuthenticated]);

  if (status === 'loading') {
    return <SplashScreen />;
  }

  if (isSplashVisible) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
