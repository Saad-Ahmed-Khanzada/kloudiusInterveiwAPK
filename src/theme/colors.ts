import type {ColorSchemeName} from 'react-native';

export type ThemeName = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  danger: string;
  inputBackground: string;
  placeholder: string;
};

export const colors: Record<ThemeName, ThemeColors> = {
  light: {
    background: '#F6F7FB',
    surface: '#FFFFFF',
    text: '#0F172A',
    mutedText: '#475569',
    border: '#E2E8F0',
    primary: '#4F46E5',
    danger: '#DC2626',
    inputBackground: '#FFFFFF',
    placeholder: '#94A3B8',
  },
  dark: {
    background: '#0B1220',
    surface: '#111827',
    text: '#E5E7EB',
    mutedText: '#9CA3AF',
    border: '#243041',
    primary: '#818CF8',
    danger: '#F87171',
    inputBackground: '#0F172A',
    placeholder: '#6B7280',
  },
};

export function getThemeName(scheme: ColorSchemeName): ThemeName {
  return scheme === 'dark' ? 'dark' : 'light';
}
