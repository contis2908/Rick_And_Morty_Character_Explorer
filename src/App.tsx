import '@mantine/core/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';
import Main from "./components/Main.tsx"

const theme = createTheme({
  fontFamily: 'Open Sans, sans-serif',
  primaryColor: 'cyan',
});

function App() {
  return (
    <MantineProvider theme={theme}>
      <Main></Main>
    </MantineProvider>
  );
}

export default App;
