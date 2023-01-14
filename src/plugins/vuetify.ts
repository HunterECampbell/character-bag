import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { createVuetify } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';
import 'vuetify/styles';

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme: {
    defaultTheme: 'emerald',
    themes: {
      // RED
      jasper: {
        dark: false,
        colors: {
          primary: '#d3929d',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      ruby: {
        dark: false,
        colors: {
          primary: '#cf4a50',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // ORANGE
      amber: {
        dark: false,
        colors: {
          primary: '#f2b705',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      carnelian: {
        dark: false,
        colors: {
          primary: '#f2bf91',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },
      dissonantDiamond: {
        dark: false,
        colors: {
          primary: '#a43d39',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // YELLOW
      agate: {
        dark: false,
        colors: {
          primary: '#f29c50',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      citrineAmethyst: {
        dark: false,
        colors: {
          primary: '#f2d377',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },

      // GREEN
      emerald: {
        dark: false,
        colors: {
          primary: '#04c835',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      opal: {
        dark: false,
        colors: {
          primary: '#05f2c7',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },

      // BLUE
      blueTopaz: {
        dark: false,
        colors: {
          primary: '#80e7f2',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },
      lapisLazuli: {
        dark: false,
        colors: {
          primary: '#3535f0',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      sapphire: {
        dark: false,
        colors: {
          primary: '#05b9e1',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // PURPLE
      moonstone: {
        dark: false,
        colors: {
          primary: '#f2ccb6',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },
      amethyst: {
        dark: false,
        colors: {
          primary: '#b988bf',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      alexandrite: {
        dark: false,
        colors: {
          primary: '#c2b6fd',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },

      // PINK
      roseQuartz: {
        dark: false,
        colors: {
          primary: '#f28d8d',
          secondary: '#323232',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#323232',
          'secondary-text-color': '#ffffff',
        },
      },
      tourmaline: {
        dark: false,
        colors: {
          primary: '#bf3f6e',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // BROWN
      tigersEye: {
        dark: false,
        colors: {
          primary: '#a67458',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      bronzite: {
        dark: false,
        colors: {
          primary: '#8c5e4d',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // GREY
      cacholong: {
        dark: false,
        colors: {
          primary: '#a69f94',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      cabochon: {
        dark: false,
        colors: {
          primary: '#798c89',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },

      // BLACK
      onyx: {
        dark: false,
        colors: {
          primary: '#364959',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
      obsidian: {
        dark: false,
        colors: {
          primary: '#100b16',
          secondary: '#f2f2f2',
          error: '#ff3333',
          disabled: '#cccccc',
          'global-white': '#f2f2f2',
          'global-dark': '#323232',
          'primary-text-color': '#ffffff',
          'secondary-text-color': '#323232',
        },
      },
    },
  },
});
