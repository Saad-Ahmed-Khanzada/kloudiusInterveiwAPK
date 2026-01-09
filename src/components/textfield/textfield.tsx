import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import {Pressable, Text, TextInput, type TextInputProps, View} from 'react-native';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

type Props = TextInputProps & {
  label: string;
  error?: string;
  showPasswordToggle?: boolean;
};

export function TextField({
  label,
  error,
  secureTextEntry,
  showPasswordToggle = false,
  ...inputProps
}: Props) {
  const {colors: themeColors} = useTheme();
  const [isSecure, setIsSecure] = React.useState(Boolean(secureTextEntry));
  const shouldShowToggle = Boolean(secureTextEntry) && showPasswordToggle;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, {color: themeColors.text}]}>{label}</Text>

      <View
        style={[
          styles.inputRow,
          {
            borderColor: error ? themeColors.danger : themeColors.border,
            backgroundColor: themeColors.inputBackground,
          },
        ]}>
        <TextInput
          {...inputProps}
          secureTextEntry={isSecure}
          placeholderTextColor={themeColors.placeholder}
          style={[styles.input, {color: themeColors.text}]}
        />

        {shouldShowToggle ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsSecure(prev => !prev)}
            style={styles.accessory}>
            <Icon
              name={isSecure ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={themeColors.mutedText}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={[styles.error, {color: themeColors.danger}]}>{error}</Text> : null}
    </View>
  );
}
