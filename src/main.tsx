import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { KundaliProvider } from './context/KundaliContext.tsx';
import { native } from './lib/native';
import './index.css';

if (native?.isDark()) document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KundaliProvider>
      <App />
    </KundaliProvider>
  </StrictMode>,
);
