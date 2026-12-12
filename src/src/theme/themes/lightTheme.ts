import type { ThemeOptions } from '@mui/material';
import { blue, cyan, green, grey, indigo, purple, teal } from '@mui/material/colors';
import {
  AfricaColors,
  AsiaColors,
  EuropeColors,
  NorthAmericaColors,
  OceaniaColors,
  SouthAmericaColors,
} from './country-colors/countryColorsLight';

const BACKGROUND_DEFAULT = '#f8f8f8';
const BACKGROUND_PAPER = '#fff';

export const lightTheme: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: blue[600],
    },
    background: {
      default: BACKGROUND_DEFAULT,
      paper: BACKGROUND_PAPER,
    },
    dataGrid: {
      rowEven: grey[50],
      rowOdd: grey[100],
    },
    data: {
      population: {
        B: grey[800],
        M: grey[700],
        K: grey[600],
      },
      area: {
        unit: grey[700],
      },
    },
    map: {
      continent: {
        af: {
          fillColor: green[200],
          strokeColor: green[800],
          pinFillColor: green[100],
          pinStrokeColor: green[900],
        },
        as: {
          fillColor: cyan[200],
          strokeColor: cyan[800],
          pinFillColor: cyan[100],
          pinStrokeColor: cyan[900],
        },
        eu: {
          fillColor: blue[200],
          strokeColor: blue[800],
          pinFillColor: blue[100],
          pinStrokeColor: blue[900],
        },
        oc: {
          fillColor: teal[200],
          strokeColor: teal[800],
          pinFillColor: teal[100],
          pinStrokeColor: teal[900],
        },
        na: {
          fillColor: purple[200],
          strokeColor: purple[800],
          pinFillColor: purple[100],
          pinStrokeColor: purple[900],
        },
        sa: {
          fillColor: indigo[200],
          strokeColor: indigo[800],
          pinFillColor: indigo[100],
          pinStrokeColor: indigo[900],
        },
      },
      country: {
        base: {
          fillColor: '',
          strokeColor: grey[900],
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
        text: grey[900],
      },
      country: {
        background: grey[100],
        border: grey[900],
        text: grey[900],
      },
      capital: {
        icon: grey[800],
        border: grey[200],
        text: grey[900],
        textBorder: grey[100],
      },
    },
  },
};
