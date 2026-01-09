import React from 'react';
import {Text, View} from 'react-native';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

type Props = {
  message: string;
};

export function FormError({message}: Props) {
  const {colors: themeColors} = useTheme();

  return (
    <View style={[styles.container, {borderColor: themeColors.danger}]}>
      <Text style={[styles.text, {color: themeColors.danger}]}>{message}</Text>
    </View>
  );
}
