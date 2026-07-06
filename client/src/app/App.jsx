import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './providers';
import AppRoutes from './routes';
import '../styles/globals.css';
import '../styles/layout.css';
import '../styles/components.css';
import '../styles/responsive.css';


export const App = () => {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  );
};

export default App;
