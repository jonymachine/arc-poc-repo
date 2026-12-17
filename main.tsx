import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return <div style={{ padding: 24, fontFamily: 'sans-serif' }}>Arc PoC loaded</div>;
}

createRoot(document.getElementById('root')!).render(<App />);
