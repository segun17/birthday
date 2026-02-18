import { Routes, Route } from 'react-router-dom';
import React from 'react';
import BirthdaySite from './pages/BirthdaySite';
import SetupForm from './pages/SetupForm';
import { ThemeProvider } from './components/ThemeProvider';
import { ScrollProvider } from './contexts/ScrollContext';

function App() {
  return (
    <ThemeProvider>
      <ScrollProvider>
        <div className="min-h-screen bg-navy">
          <Routes>
            <Route path="/" element={<BirthdaySite />} />
            <Route path="/setup" element={<SetupForm />} />
          </Routes>
        </div>
      </ScrollProvider>
    </ThemeProvider>
  );
}

export default App;