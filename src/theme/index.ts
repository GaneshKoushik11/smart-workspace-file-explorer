import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false
};

export const theme = extendTheme({
  config,
  semanticTokens: {
    colors: {
      appBg: {
        default: 'gray.50',
        _dark: 'gray.900'
      },
      panelBg: {
        default: 'white',
        _dark: 'gray.800'
      },
      panelBorder: {
        default: 'blackAlpha.200',
        _dark: 'whiteAlpha.200'
      },
      mutedText: {
        default: 'gray.500',
        _dark: 'gray.300'
      },
      hoverBg: {
        default: 'blackAlpha.50',
        _dark: 'whiteAlpha.100'
      },
      activeBg: {
        default: 'purple.50',
        _dark: 'whiteAlpha.200'
      }
    }
  },
  styles: {
    global: {
      'html, body, #root': {
        minHeight: '100%'
      },
      body: {
        bg: 'appBg',
        color: 'inherit'
      }
    }
  },
  radii: {
    xl: '18px'
  },
  fonts: {
    heading: 'Inter, sans-serif',
    body: 'Inter, sans-serif'
  }
});