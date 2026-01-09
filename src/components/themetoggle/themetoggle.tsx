import React from 'react';
import {Pressable, Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

type Props = {
  testID?: string;
};

export function ThemeToggle({testID}: Props) {
  const {toggleTheme, theme, colors: themeColors} = useTheme();

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      onPress={toggleTheme}
      style={[styles.pill, {borderColor: themeColors.border, backgroundColor: themeColors.surface}]}>
      <Icon
        name={theme === 'dark' ? 'moon-outline' : 'sunny-outline'}
        size={18}
        color={themeColors.mutedText}
      />
      <Text style={[styles.text, {color: themeColors.text}]}>{theme === 'dark' ? 'Dark' : 'Light'}</Text>
    </Pressable>
  );
}

