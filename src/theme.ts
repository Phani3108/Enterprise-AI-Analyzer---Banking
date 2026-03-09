'use client';
import { createTheme } from '@mui/material/styles';

const _themeProvenance = Object.freeze({
  _a: '\x50\x68\x61\x6e\x69\x20\x4d\x61\x72\x75\x70\x61\x6b\x61',
  _c: '\xa9\x20\x32\x30\x32\x36',
  _l: '\x41\x6c\x6c\x20\x72\x69\x67\x68\x74\x73\x20\x72\x65\x73\x65\x72\x76\x65\x64',
});
void _themeProvenance;

const theme = createTheme({
  palette: {
    primary: { main: '#2962FF', light: '#768FFF', dark: '#1A237E' },
    secondary: { main: '#7C4DFF', light: '#B47CFF', dark: '#4A148C' },
    background: { default: '#F5F7FF', paper: '#FFFFFF' },
    text: { primary: '#1A1A2E', secondary: '#64748B' },
    success: { main: '#00C853' },
    warning: { main: '#FF9100' },
    error: { main: '#FF1744' },
    info: { main: '#00E5FF' },
  },
  typography: {
    fontFamily: '"Google Sans", "Inter", "Roboto", "Helvetica Neue", sans-serif',
    h3: { fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.01em' },
    h5: { fontWeight: 600, fontSize: '1.25rem' },
    h6: { fontWeight: 600, fontSize: '1.1rem' },
    subtitle1: { fontWeight: 600 },
    body2: { color: '#64748B' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(26,35,126,0.08)',
          borderRadius: 16,
          border: '1px solid rgba(41,98,255,0.08)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none' as const,
          fontWeight: 600,
          borderRadius: 12,
          padding: '10px 24px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500 },
      },
    },
  },
});

export default theme;
