import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0088EA',
    onPrimary: '#fff',
    primaryContainer: '#b3dfff',
    secondary: '#fff',
    onSecondary: '#0088EA',
    background: '#fff',
    surface: '#fff',
    error: '#930000',
    onError: '#fff',
    // Optional: use manually in components via style
    primaryO80: '#0088EACC',
    primaryO60: '#0088EA99',
    primaryO50: '#0088EA80',
    primaryO40: '#0088EA66',
    primaryO20: '#0088EA33',
    primaryO15: '#0088EA22',
    errorO15: '#93000022',
  },
};

export default theme;
