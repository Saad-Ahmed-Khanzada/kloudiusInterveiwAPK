import {colors} from '../theme/colors';
import {useThemeContext} from '../contexts/themecontext';

export function useTheme() {
  const {resolvedTheme, toggle, mode, setMode} = useThemeContext();
  const theme = resolvedTheme;

  return {
    theme,
    isDark: theme === 'dark',
    colors: colors[theme],
    mode,
    setMode,
    toggleTheme: toggle,
  };
}
