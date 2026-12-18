export interface FlowTheme {
  mode: 'dark' | 'light';
  bg: string;
  bg2: string;
  card: string;
  card2: string;
  border: string;
  borderHover: string;
  purple: string;
  purple2: string;
  purpleDark: string;
  green: string;
  greenDark: string;
  blue: string;
  amber: string;
  red: string;
  pink: string;
  text: string;
  muted: string;
  muted2: string;
  codeBg: string;
  editorBg: string;
  shadow: string;
  overlay: string;
}

export const darkTheme: FlowTheme = {
  mode: 'dark',
  bg: '#0B0F14',
  bg2: '#111821',
  card: '#151E29',
  card2: '#1A2534',
  border: '#263445',
  borderHover: '#3A506B',
  purple: '#8B5CF6',
  purple2: '#A78BFA',
  purpleDark: '#7C3AED',
  green: '#22C55E',
  greenDark: '#16A34A',
  blue: '#38BDF8',
  amber: '#F59E0B',
  red: '#F87171',
  pink: '#F472B6',
  text: '#F8FAFC',
  muted: '#94A3B8',
  muted2: '#64748B',
  codeBg: '#0D1520',
  editorBg: '#0A111C',
  shadow: '0 10px 30px rgba(0,0,0,.35)',
  overlay: 'rgba(2,6,12,.72)',
};

export const lightTheme: FlowTheme = {
  mode: 'light',
  bg: '#F1F5F9',
  bg2: '#FFFFFF',
  card: '#FFFFFF',
  card2: '#F8FAFC',
  border: '#E2E8F0',
  borderHover: '#CBD5E1',
  purple: '#8B5CF6',
  purple2: '#7C3AED',
  purpleDark: '#7C3AED',
  green: '#22C55E',
  greenDark: '#16A34A',
  blue: '#0284C7',
  amber: '#D97706',
  red: '#DC2626',
  pink: '#DB2777',
  text: '#0F172A',
  muted: '#64748B',
  muted2: '#94A3B8',
  codeBg: '#0F172A',
  editorBg: '#0F172A',
  shadow: '0 10px 30px rgba(15,23,42,.10)',
  overlay: 'rgba(15,23,42,.45)',
};
