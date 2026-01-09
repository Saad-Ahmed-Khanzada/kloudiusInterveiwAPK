import React from 'react';
import {KeyboardAvoidingView, Platform, Pressable, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import type {AuthStackParamList} from '../../navigation/types';
import {CustomButton} from '../../components/custombutton/custombutton';
import {FormError} from '../../components/formerror/formerror';
import {ScreenHeader} from '../../components/screenheader/screenheader';
import {TextField} from '../../components/textfield/textfield';
import {ThemeToggle} from '../../components/themetoggle/themetoggle';
import {useAuth} from '../../hooks/useauth';
import {useTheme} from '../../hooks/usetheme';
import {AuthError} from '../../types/auth';
import {isValidEmail} from '../../utils/validation';
import {styles} from './styles';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<Nav>();
  const {colors: themeColors} = useTheme();
  const {login} = useAuth();

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<{email?: string; password?: string}>({});
  const [touched, setTouched] = React.useState<{email: boolean; password: boolean}>({
    email: false,
    password: false,
  });
  const [didSubmit, setDidSubmit] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const hasErrors = Boolean(fieldErrors.email || fieldErrors.password);

  const validateEmail = React.useCallback((value: string) => {
    if (!isValidEmail(value)) {
      return 'Please enter a valid email address.';
    }
    return undefined;
  }, []);

  const validatePassword = React.useCallback((value: string) => {
    if (value.trim().length < 6) {
      return 'Password must be at least 6 characters.';
    }
    return undefined;
  }, []);

  const isFormValid = React.useMemo(
    () => !validateEmail(email) && !validatePassword(password),
    [email, password, validateEmail, validatePassword],
  );

  const validate = React.useCallback(() => {
    const next: typeof fieldErrors = {};

    const emailError = validateEmail(email);
    if (emailError) {
      next.email = emailError;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      next.password = passwordError;
    }

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }, [email, password, validateEmail, validatePassword]);

  const onSubmit = React.useCallback(async () => {
    setFormError(null);
    setDidSubmit(true);
    if (!validate()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await login({email, password});
    } catch (err) {
      if (err instanceof AuthError) {
        setFormError(err.message);
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [email, login, password, validate]);

  const onEmailChange = React.useCallback(
    (value: string) => {
      setEmail(value);
      if (formError) {
        setFormError(null);
      }

      const shouldValidate = Boolean(fieldErrors.email) || touched.email || didSubmit;
      if (!shouldValidate) {
        return;
      }
      setFieldErrors(prev => ({...prev, email: validateEmail(value)}));
    },
    [didSubmit, fieldErrors.email, formError, touched.email, validateEmail],
  );

  const onPasswordChange = React.useCallback(
    (value: string) => {
      setPassword(value);
      if (formError) {
        setFormError(null);
      }

      const shouldValidate = Boolean(fieldErrors.password) || touched.password || didSubmit;
      if (!shouldValidate) {
        return;
      }
      setFieldErrors(prev => ({...prev, password: validatePassword(value)}));
    },
    [didSubmit, fieldErrors.password, formError, touched.password, validatePassword],
  );

  return (
    <SafeAreaView style={[styles.safeArea, {backgroundColor: themeColors.background}]}>
      <KeyboardAvoidingView
        behavior={Platform.select({ios: 'padding', android: undefined})}
        style={styles.container}>
        <ScreenHeader title="Login" align="center" />
        <View style={styles.headerActions}>
          <ThemeToggle />
        </View>

        <View style={[styles.card, {backgroundColor: themeColors.surface, borderColor: themeColors.border}]}>
          {formError ? <FormError message={formError} /> : null}

          <TextField
            label="Email"
            value={email}
            onChangeText={onEmailChange}
            placeholder="name@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            error={fieldErrors.email}
            onBlur={() => {
              setTouched(prev => ({...prev, email: true}));
              setFieldErrors(prev => ({...prev, email: validateEmail(email)}));
            }}
          />

          <TextField
            label="Password"
            value={password}
            onChangeText={onPasswordChange}
            placeholder="••••••••"
            secureTextEntry
            showPasswordToggle
            autoCapitalize="none"
            error={fieldErrors.password}
            onBlur={() => {
              setTouched(prev => ({...prev, password: true}));
              setFieldErrors(prev => ({...prev, password: validatePassword(password)}));
            }}
          />

          <CustomButton
            title="Login"
            onPress={onSubmit}
            loading={isSubmitting}
            disabled={isSubmitting || hasErrors || !isFormValid}
          />
        </View>

        <View style={styles.footerRow}>
          <Text style={[styles.footerText, {color: themeColors.mutedText}]}>No account?</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('Signup')}
            disabled={isSubmitting}>
            <Text style={[styles.link, {color: themeColors.primary}]}>Go to Signup</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
