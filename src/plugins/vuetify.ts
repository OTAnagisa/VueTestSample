/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'

const lightTheme = {
  dark: false,
  colors: {
    primary: '#1E88E5',
    secondary: '#FF9800',
    success: '#43A047',
    warning: '#FB8C00',
    error: '#E53935',
    info: '#00ACC1',
    background: '#F5F7FB',
    surface: '#FFFFFF',
    'surface-variant': '#E8EEF6',
  },
}

const darkTheme = {
  dark: true,
  colors: {
    primary: '#90CAF9',
    secondary: '#FFD180',
    success: '#81C784',
    warning: '#FFB74D',
    error: '#EF9A9A',
    info: '#80DEEA',
    background: '#121212',
    surface: '#1E1E1E',
    'surface-variant': '#2C2C2C',
  },
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  blueprint: md3,
  theme: {
    defaultTheme: 'light',
    variations: {
      colors: ['primary', 'secondary'],
      lighten: 2,
      darken: 2,
    },
    themes: {
      light: lightTheme,
      dark: darkTheme,
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      density: 'comfortable',
    },
    VCard: {
      rounded: 'xl',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
    },
  },
})
