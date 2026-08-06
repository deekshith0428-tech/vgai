import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(17, 22, 36, 0.95)',
                color: '#F5F7FA',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                borderRadius: '12px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 0 25px -5px rgba(0, 229, 255, 0.25)',
              },
              success: {
                iconTheme: {
                  primary: '#00D68F',
                  secondary: '#05070D',
                },
              },
              error: {
                iconTheme: {
                  primary: '#FF3B5C',
                  secondary: '#05070D',
                },
              },
            }}
          />
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
