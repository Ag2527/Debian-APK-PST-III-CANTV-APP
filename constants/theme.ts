// constants/theme.ts
export const Colors = {
  light: {
    text: '#212529',
    background: '#F8F9FA',
    tint: '#0033A0', // Azul CANTV
    tabIconDefault: '#6C757D',
    tabIconSelected: '#0033A0',
    card: '#FFFFFF',
    border: '#DEE2E6',
    progressHigh: '#2DC653', // Verde (>50%)
    progressMedium: '#FFC107', // Amarillo (20-50%)
    progressLow: '#DC3545', // Rojo (<20%)
    alertBackground: '#FFF3F3',
  },
  dark: {
    text: '#F8F9FA',
    background: '#121212',
    tint: '#4285F4',
    tabIconDefault: '#9A9A9A',
    tabIconSelected: '#4285F4',
    card: '#1E1E1E',
    border: '#2C2C2C',
    progressHigh: '#2DC653',
    progressMedium: '#FFC107',
    progressLow: '#DC3545',
    alertBackground: '#2A1A1A',
  },
};

export const Typography = {
  title: { fontSize: 24, fontWeight: '700' as const },
  subtitle: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
};