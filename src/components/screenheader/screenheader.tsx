import React from 'react';
import {Text, View} from 'react-native';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

type Props = {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

export function ScreenHeader({title, subtitle, align = 'left'}: Props) {
  const {colors: themeColors} = useTheme();

  return (
    <View style={[styles.container, align === 'center' ? styles.centered : null]}>
      <Text style={[styles.title, {color: themeColors.text}]}>{title}</Text>
      {subtitle ? (
        <Text style={[styles.subtitle, {color: themeColors.mutedText}]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}
