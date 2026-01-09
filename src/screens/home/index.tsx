import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {CustomButton} from '../../components/custombutton/custombutton';
import {ScreenHeader} from '../../components/screenheader/screenheader';
import {ThemeToggle} from '../../components/themetoggle/themetoggle';
import {useAuth} from '../../hooks/useauth';
import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

export function HomeScreen() {
  const {colors: themeColors} = useTheme();
  const {user, logout} = useAuth();

  return (
    <SafeAreaView style={[styles.safeArea, {backgroundColor: themeColors.background}]}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.topBarSpacer} />
          <ScreenHeader title="Home" subtitle="You’re logged in." align="center" />
          <ThemeToggle />
        </View>

        <View style={styles.center}>
          <View style={[styles.card, {backgroundColor: themeColors.surface, borderColor: themeColors.border}]}>
            <View style={[styles.avatar, {backgroundColor: themeColors.background, borderColor: themeColors.border}]}>
              <Text style={[styles.avatarText, {color: themeColors.text}]}>
                {(user?.name?.trim()?.[0] ?? 'U').toUpperCase()}
              </Text>
            </View>

            <Text style={[styles.name, {color: themeColors.text}]}>{user?.name ?? '-'}</Text>
            <Text style={[styles.email, {color: themeColors.mutedText}]}>{user?.email ?? '-'}</Text>
          </View>

          <View style={styles.actions}>
            <CustomButton title="Logout" onPress={logout} variant="danger" />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
