import React from 'react';
import {KeyboardAvoidingView, Platform, Pressable, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import type {AuthStackParamList} from '../../navigation/types';
import {AppModal} from '../../components/appmodal/appmodal';
import {CustomButton} from '../../components/custombutton/custombutton';
import {FormError} from '../../components/formerror/formerror';
import {ScreenHeader} from '../../components/screenheader/screenheader';
import {TextField} from '../../components/textfield/textfield';
import {ThemeToggle} from '../../components/themetoggle/themetoggle';
import {useAuth} from '../../hooks/useauth';
import {useTheme} from '../../hooks/usetheme';
import {AuthError} from '../../types/auth';
import {isValidEmail, isValidPassword} from '../../utils/validation';
import {styles} from './styles';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Signup'>;

export function SignupScreen() {
  const navigation = useNavigation<Nav>();
  const {colors: themeColors} = useTheme();
  const {signup} = useAuth();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<{name?: string; email?: string; password?: string}>(
    {},
  );
  const [touched, setTouched] = React.useState<{name: boolean; email: boolean; password: boolean}>({
    name: false,
    email: false,
    password: false,
  });
  const [didSubmit, setDidSubmit] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = React.useState(false);
  const hasErrors = Boolean(fieldErrors.name || fieldErrors.email || fieldErrors.password);

  const validateName = React.useCallback((value: string) => {
    if (!value.trim()) {
      return 'Name is required.';
    }
    return undefined;
  }, []);

  const validateEmail = React.useCallback((value: string) => {
    if (!value.trim() || !isValidEmail(value)) {
      return 'Please enter a valid email address.';
    }
    return undefined;
  }, []);

  const validatePassword = React.useCallback((value: string) => {
    if (!isValidPassword(value)) {
      return 'Password must be at least 6 characters.';
    }
    return undefined;
  }, []);

  const isFormValid = React.useMemo(
    () => !validateName(name) && !validateEmail(email) && !validatePassword(password),
    [email, name, password, validateEmail, validateName, validatePassword],
  );

  const validate = React.useCallback(() => {
    const next: typeof fieldErrors = {};

    const nameError = validateName(name);
    if (nameError) {
      next.name = nameError;
    }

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
  }, [email, name, password, validateEmail, validateName, validatePassword]);

  const onSubmit = React.useCallback(async () => {
    setFormError(null);
    setDidSubmit(true);
    if (!validate()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await signup({name, email, password});
      setIsSuccessModalVisible(true);
      setName('');
      setEmail('');
      setPassword('');
      setFieldErrors({});
      setTouched({name: false, email: false, password: false});
      setDidSubmit(false);
    } catch (err) {
      if (err instanceof AuthError) {
        setFormError(err.message);
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [email, name, password, signup, validate]);

  const onNameChange = React.useCallback(
    (value: string) => {
      setName(value);
      if (formError) {
        setFormError(null);
      }

      const shouldValidate = Boolean(fieldErrors.name) || touched.name || didSubmit;
      if (!shouldValidate) {
        return;
      }
      setFieldErrors(prev => ({...prev, name: validateName(value)}));
    },
    [didSubmit, fieldErrors.name, formError, touched.name, validateName],
  );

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
        <ScreenHeader title="Create account" subtitle="Sign up to get started." align="center" />
        <View style={styles.headerActions}>
          <ThemeToggle />
        </View>

        <View style={[styles.card, {backgroundColor: themeColors.surface, borderColor: themeColors.border}]}>
          {formError ? <FormError message={formError} /> : null}

          <TextField
            label="Name"
            value={name}
            onChangeText={onNameChange}
            placeholder="Your name"
            autoCapitalize="words"
            error={fieldErrors.name}
            onBlur={() => {
              setTouched(prev => ({...prev, name: true}));
              setFieldErrors(prev => ({...prev, name: validateName(name)}));
            }}
          />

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
            placeholder="At least 6 characters"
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
            title="Signup"
            onPress={onSubmit}
            loading={isSubmitting}
            disabled={isSubmitting || hasErrors || !isFormValid}
          />
        </View>

        <View style={styles.footerRow}>
          <Text style={[styles.footerText, {color: themeColors.mutedText}]}>Already have an account?</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('Login')}
            disabled={isSubmitting}>
            <Text style={[styles.link, {color: themeColors.primary}]}>Go to Login</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      <AppModal
        visible={isSuccessModalVisible}
        title="Account created"
        message="Your account has been created successfully. Please log in to continue."
        primaryActionTitle="Go to Login"
        onPrimaryAction={() => {
          setIsSuccessModalVisible(false);
          navigation.navigate('Login');
        }}
        onRequestClose={() => setIsSuccessModalVisible(false)}
      />
    </SafeAreaView>
  );
}
