import React from 'react';
import {ActivityIndicator, Text, View} from 'react-native';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

export function SplashScreen() {
  const {colors: themeColors} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: themeColors.background}]}>
      <View style={styles.content}>
        <Text style={[styles.title, {color: themeColors.text}]}>Welcome To Kloudios Interview App</Text>
        <Text style={[styles.subtitle, {color: themeColors.mutedText}]}>by Saad Ahmed Khanzada</Text>
        <Text style={[styles.subtitle, {color: themeColors.mutedText}]}>Loading…</Text>
        <ActivityIndicator color={themeColors.primary} />
      </View>
    </View>
  );
}
