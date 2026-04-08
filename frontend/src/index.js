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
      theme="dark"
      toastOptions={{
        style: {
          background: '#141414',
          color: '#FFFFFF',
          border: '1px solid rgba(255, 102, 0, 0.5)',
        },
      }}
    />
  </React.StrictMode>
);
