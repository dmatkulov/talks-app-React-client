import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, createBrowserRouter } from 'react-router-dom';
import { store } from '@/app/store.ts';

import App from './App.tsx';
import '@/styles/globals.css';
import '@/styles/index.css'
import { ThemeProvider } from '@/components/theme-provider';
import { HeroUIProvider } from '@heroui/system';
import { Provider } from 'react-redux';

const router = createBrowserRouter([
  {
    path: '/auth',
    element: <h1>Auth</h1>,
  },
  {
    path: '/',
    element: <h1>Layout</h1>,
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
          <HeroUIProvider>
          <ThemeProvider>
            <App />
          </ThemeProvider>
          </HeroUIProvider>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
);
