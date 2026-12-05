import { darkColors, lightColors } from './colors';
import { fontSize, fontWeight, radius, spacing } from './tokens';

const shared = { spacing, radius, fontSize, fontWeight };

export const lightTheme = { ...shared, colors: lightColors, isDark: false, shadow: { card: '0px 2px 8px rgba(0, 0, 0, 0.08)' } };
export const darkTheme = { ...shared, colors: darkColors, isDark: true, shadow: { card: '0px 2px 8px rgba(0, 0, 0, 0.4)' } };

export type Theme = typeof lightTheme;