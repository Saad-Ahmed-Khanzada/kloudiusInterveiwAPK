import React from 'react';
import {ActivityIndicator, Pressable, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {useTheme} from '../../hooks/usetheme';
import {styles} from './styles';

type Variant = 'primary' | 'secondary' | 'danger';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: Variant;
  gradient?: boolean;
  gradientColors?: string[];
  testID?: string;
};

function getVariantStyles(variant: Variant, themeColors: ReturnType<typeof useTheme>['colors']) {
  switch (variant) {
    case 'secondary':
      return {
        backgroundColor: 'transparent',
        gradientColors: null as null,
        borderWidth: 1,
        borderColor: themeColors.border,
        textColor: themeColors.text,
        spinnerColor: themeColors.text,
      };
    case 'danger':
      return {
        backgroundColor: 'transparent',
        gradientColors: ['#EF4444', themeColors.danger],
        borderWidth: 0,
        borderColor: 'transparent',
        textColor: '#FFFFFF',
        spinnerColor: '#FFFFFF',
      };
    case 'primary':
    default:
      return {
        backgroundColor: 'transparent',
        gradientColors: ['#2563EB', '#1D4ED8'],
        borderWidth: 0,
        borderColor: 'transparent',
        textColor: '#FFFFFF',
        spinnerColor: '#FFFFFF',
      };
  }
}

export function CustomButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  gradient = true,
  gradientColors,
  testID,
}: Props) {
  const {colors: themeColors} = useTheme();
  const variantStyles = getVariantStyles(variant, themeColors);
  const isDisabled = disabled || loading;
  const shouldUseGradient = gradient && variant !== 'secondary';
  const colors = gradientColors ?? variantStyles.gradientColors;
  const fallbackBackgroundColor = variant === 'secondary' ? 'transparent' : themeColors.surface;

  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      style={({pressed}) => [
        styles.buttonBase,
        {borderWidth: variantStyles.borderWidth, borderColor: variantStyles.borderColor},
        {opacity: pressed ? 0.9 : 1},
        isDisabled ? styles.disabled : null,
      ]}>
      {shouldUseGradient && colors ? (
        <LinearGradient
          colors={colors}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.backgroundFill}
        />
      ) : (
        <View style={[styles.backgroundFill, {backgroundColor: fallbackBackgroundColor}]} />
      )}

      {loading ? <ActivityIndicator color={variantStyles.spinnerColor} /> : null}
      <Text style={[styles.buttonText, {color: variantStyles.textColor}]}>{title}</Text>
    </Pressable>
  );
}
