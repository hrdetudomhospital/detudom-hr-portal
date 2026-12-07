// ======================================
// =========Code ส่วนของ Import & Global Styles ===============
// ======================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/global.css';
import App from './App.tsx';

// ======================================
// =========Code ส่วนของ Root Render ===============
// ======================================
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);