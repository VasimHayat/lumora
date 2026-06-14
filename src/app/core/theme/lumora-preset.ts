import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Lumora brand theme — a warm "cream + magenta/plum" editorial palette
 * ported from the ag-referral design system into PrimeNG's Aura.
 *
 * Because every Lumora component reads PrimeNG CSS variables
 * (--p-content-background, --p-text-color, --p-primary-color, …),
 * remapping these semantic tokens re-skins the entire app — light & dark.
 *
 * Surface scale = warm cream → ink.  Primary ramp = magenta → plum.
 */
export const LumoraPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fdf0f7',
      100: '#fbd9ec',
      200: '#f6b3d6',
      300: '#ee82ba',
      400: '#d94e97',
      500: '#b21e72', // magenta — primary accent
      600: '#a01a6d', // plum-from
      700: '#6d1147', // plum-mid
      800: '#4a0c30',
      900: '#2e0a22', // plum-to
      950: '#1c0614',
    },
    colorScheme: {
      light: {
        primary: {
          color: '{primary.500}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.600}',
          activeColor: '{primary.700}',
        },
        highlight: {
          background: 'rgba(178, 30, 114, 0.10)',
          focusBackground: 'rgba(178, 30, 114, 0.18)',
          color: '{primary.700}',
          focusColor: '{primary.800}',
        },
        content: {
          background: '#ffffff', // cards sit white on the cream canvas
          hoverBackground: '#f4ecdf', // cream-2
          borderColor: '#ecdfd3', // line
          color: '#1f1a17', // ink
        },
        text: {
          color: '#1f1a17',
          hoverColor: '#1f1a17',
          mutedColor: '#6b625b',
          hoverMutedColor: '#564e48',
        },
        surface: {
          0: '#ffffff',
          50: '#fbf7ef', // cream — page canvas
          100: '#f4ecdf', // cream-2
          200: '#ecdfd3', // line
          300: '#ddc9b8',
          400: '#c4ad98',
          500: '#6b625b', // muted
          600: '#564e48',
          700: '#423b36',
          800: '#2c2723',
          900: '#1f1a17', // ink
          950: '#14110f',
        },
      },
      dark: {
        primary: {
          color: '{primary.400}',
          contrastColor: '#1c0614',
          hoverColor: '{primary.300}',
          activeColor: '{primary.200}',
        },
        highlight: {
          background: 'rgba(236, 130, 186, 0.16)',
          focusBackground: 'rgba(236, 130, 186, 0.24)',
          color: '#fbd9ec',
          focusColor: '#ffffff',
        },
        content: {
          background: '#34132a', // plum-tinted card
          hoverBackground: '#421935',
          borderColor: '#511f41',
          color: '#f7e9f1',
        },
        text: {
          color: '#f7e9f1',
          hoverColor: '#ffffff',
          mutedColor: '#c9a9bd',
          hoverMutedColor: '#e6cdda',
        },
        surface: {
          0: '#34132a',
          50: '#2e0a22', // deep plum — page canvas
          100: '#3a1530',
          200: '#511f41',
          300: '#6d2a57',
          400: '#8a3a72',
          500: '#c9a9bd',
          600: '#d8bccd',
          700: '#e6cdda',
          800: '#f0dde8',
          900: '#f7e9f1',
          950: '#fdf5f9',
        },
      },
    },
  },
});
