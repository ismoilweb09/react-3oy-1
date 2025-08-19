import React from 'react';
import './i18n';
import Header from './companents/Header';
import Hero from './companents/Hero';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors">
      <Header />
      <Hero />
    </div>
  );
}

export default App;