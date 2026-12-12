import type { ThemeOptions } from '@mui/material';
import { blue, cyan, green, grey, indigo, purple, teal } from '@mui/material/colors';
import { alpha, darken } from '@mui/material/styles';
import {
  AfricaColors,
  AsiaColors,
  EuropeColors,
  NorthAmericaColors,
  OceaniaColors,
  SouthAmericaColors,
} from './country-colors/countryColorsDark';

const BACKGROUND_DEFAULT = '#121212';
const BACKGROUND_PAPER = '#1e1e1e';
const CONTINENT_PIN_FILL = alpha(darken(blue[900], 0.7), 0.9);

export const darkTheme: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: {
      main: blue[400],
    },
    background: {
      default: BACKGROUND_DEFAULT,
      paper: BACKGROUND_PAPER,
    },
    action: {
      selected: grey[800],
      hover: grey[700],
    },
    dataGrid: {
      rowEven: darken(grey[900], 0.2),
      rowOdd: darken(grey[900], 0.4),
    },
    data: {
      population: {
        B: grey[300],
        M: grey[400],
        K: grey[500],
      },
      area: {
        unit: grey[400],
      },
    },
    map: {
      continent: {
        af: {
          fillColor: darken(green[900], 0.05),
          strokeColor: green[500],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: green[300],
        },
        as: {
          fillColor: darken(cyan[900], 0.1),
          strokeColor: cyan[600],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: cyan[400],
        },
        eu: {
          fillColor: darken(blue[900], 0.1),
          strokeColor: blue[600],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: blue[300],
        },
        oc: {
          fillColor: darken(teal[900], 0.25),
          strokeColor: teal[600],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: teal[400],
        },
        na: {
          fillColor: darken(purple[900], 0.25),
          strokeColor: purple[500],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: purple[300],
        },
        sa: {
          fillColor: darken(indigo[900], 0.2),
          strokeColor: indigo[400],
          pinFillColor: CONTINENT_PIN_FILL,
          pinStrokeColor: indigo[300],
        },
      },
      country: {
        base: {
          fillColor: '',
          strokeColor: darken(grey[100], 0.4),
        },
        ...AfricaColors,
        ...AsiaColors,
        ...EuropeColors,
        ...OceaniaColors,
        ...NorthAmericaColors,
        ...SouthAmericaColors,
      },
    },
    pin: {
      continent: {
        text: grey[100],
      },
      country: {
        background: grey[900],
        border: darken(grey[100], 0.8),
        text: grey[100],
      },
      capital: {
        icon: grey[100],
        border: grey[500],
        text: grey[100],
        textBorder: darken(grey[800], 0.25),
      },
    },
  },
};
