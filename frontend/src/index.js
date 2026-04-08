import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Toaster } from 'sonner';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right"
      theme="light"
      toastOptions={{
        style: {
          background: 'linear-gradient(135deg, #C8C8C8 0%, #E8E8E8 100%)',
          color: '#000000',
          border: '2px solid #000000',
          fontWeight: '600',
        },
      }}
    />
  </React.StrictMode>
);
