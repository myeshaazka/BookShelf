import { Platform } from 'react-native';

export const colors = {
  background: '#F8FAFC',
  backgroundDeep: '#F1F5F9',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  primary: '#0F172A',
  secondary: '#64748B',
  muted: '#94A3B8',
  accent: '#2563EB',
  accentDark: '#1D4ED8',
  accentSoft: '#EFF6FF',
  border: '#E2E8F0',
  borderSoft: '#F1F5F9',
  star: '#F59E0B',
  success: '#10B981',
  successSoft: '#ECFDF5',
  successText: '#059669',
  danger: '#EF4444',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',
  dangerText: '#991B1B',
  white: '#FFFFFF',
  overlay: 'rgba(15, 23, 42, 0.45)',
};

export const gradients = {
  hero: ['#EFF6FF', '#F8FAFC'],
  warm: ['#2563EB', '#1D4ED8'],
  card: ['#FFFFFF', '#F8FAFC'],
  fallback: [
    ['#2563EB', '#1E40AF'],
    ['#0D9488', '#0F766E'],
    ['#7C3AED', '#5B21B6'],
    ['#EA580C', '#C2410C'],
    ['#475569', '#1E293B'],
  ],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 26,
  pill: 999,
};

export const fonts = {
  heading: 'Inter_700Bold',
  headingSemi: 'Inter_600SemiBold',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const shadow = {
  card: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
    },
    android: { elevation: 2 },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
    },
    android: { elevation: 6 },
    default: {},
  }),
  cover: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 14,
    },
    android: { elevation: 4 },
    default: {},
  }),
  accentButton: Platform.select({
    ios: {
      shadowColor: '#2563EB',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
    },
    android: { elevation: 4 },
    default: {},
  }),
};

export const layout = {
  screenPadding: 20,
  tabBarSpace: 24,
};

export const typography = {
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.secondary,
  },
  screenTitle: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primary,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontFamily: fonts.headingSemi,
    fontSize: 19,
    color: colors.primary,
    letterSpacing: -0.3,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.secondary,
  },
};
