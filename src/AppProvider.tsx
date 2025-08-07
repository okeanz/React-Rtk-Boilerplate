import { store } from '@/shared/store';
import { createTheme, MantineColorsTuple, MantineProvider } from '@mantine/core';
import * as React from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';

const primary: MantineColorsTuple = [
  '#e4f5ff',
  '#cce5ff',
  '#9ac8ff',
  '#64aaff',
  '#3990fe',
  '#1e7ffe',
  '#0977ff',
  '#0065e4',
  '#005acd',
  '#004db5',
];

const theme = createTheme({
  defaultRadius: 'md',
  primaryColor: 'primary',
  colors: {
    primary,
  },
});

function ErrorFallback() {
  return (
    <div role="alert">
      <h2>Ooops, something went wrong :( </h2>
    </div>
  );
}

type AppProviderProps = {
  children: React.ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Provider store={store}>
        <MantineProvider theme={theme}>
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Router>{children}</Router>
          </ErrorBoundary>
        </MantineProvider>
      </Provider>
    </React.Suspense>
  );
}
