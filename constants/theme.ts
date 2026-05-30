// constants/theme.ts
export const Colors = {
  light: {
    // Colores principales
    primary: '#0033A0', // Azul CANTV
    primaryDark: '#002880',
    primaryLight: '#4D94FF',
    
    // Colores de fondo y superficie
    background: '#F5F7FA',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    
    // Texto
    text: '#1A1A2E',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    
    // Bordes y divisores
    border: '#E5E7EB',
    divider: '#F3F4F6',
    
    // Estados de tabs
    tabIconDefault: '#9CA3AF',
    tabIconSelected: '#0033A0',
    
    // Colores semánticos
    success: '#10B981',
    successLight: '#D1FAE5',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    error: '#EF4444',
    errorLight: '#FEE2E2',
    info: '#3B82F6',
    infoLight: '#DBEAFE',
    
    // Progreso (combustible)
    progressHigh: '#10B981', // Verde (>50%)
    progressMedium: '#F59E0B', // Amarillo (20-50%)
    progressLow: '#EF4444', // Rojo (<20%)
    
    // Alertas
    alertBackground: '#FEF2F2',
    
    // Sombras (iOS/Android)
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    // Colores principales
    primary: '#4D94FF',
    primaryDark: '#0033A0',
    primaryLight: '#80B3FF',
    
    // Colores de fondo y superficie
    background: '#0F172A',
    surface: '#1E293B',
    surfaceElevated: '#334155',
    
    // Texto
    text: '#F1F5F9',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',
    
    // Bordes y divisores
    border: '#334155',
    divider: '#1E293B',
    
    // Estados de tabs
    tabIconDefault: '#6B7280',
    tabIconSelected: '#4D94FF',
    
    // Colores semánticos
    success: '#34D399',
    successLight: '#064E3B',
    warning: '#FBBF24',
    warningLight: '#78350F',
    error: '#F87171',
    errorLight: '#7F1D1D',
    info: '#60A5FA',
    infoLight: '#1E3A8A',
    
    // Progreso (combustible)
    progressHigh: '#34D399',
    progressMedium: '#FBBF24',
    progressLow: '#F87171',
    
    // Alertas
    alertBackground: '#450A0A',
    
    // Sombras
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
};

export const Typography = {
  // Tamaños de fuente
  xs: { fontSize: 10, fontWeight: '400' as const },
  sm: { fontSize: 12, fontWeight: '400' as const },
  base: { fontSize: 14, fontWeight: '400' as const },
  md: { fontSize: 16, fontWeight: '500' as const },
  lg: { fontSize: 18, fontWeight: '600' as const },
  xl: { fontSize: 20, fontWeight: '600' as const },
  '2xl': { fontSize: 24, fontWeight: '700' as const },
  '3xl': { fontSize: 30, fontWeight: '800' as const },
  
  // Pesos comunes
  regular: { fontWeight: '400' as const },
  medium: { fontWeight: '500' as const },
  semibold: { fontWeight: '600' as const },
  bold: { fontWeight: '700' as const },
  
  // Estilos predefinidos
  title: { fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.5 },
  subtitle: { fontSize: 18, fontWeight: '600' as const, letterSpacing: -0.3 },
  body: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
  button: { fontSize: 14, fontWeight: '600' as const, letterSpacing: 0.3 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};