// src/components/ThemeProvider.jsx
import React, { createContext, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const theme = {
    colors: {
      navy: '#0a192f',
      navyLight: '#112240',
      gold: '#FFD700',
      goldLight: '#FFE55C',
      white: '#FFFFFF',
      offwhite: '#F8F9FA'
    },
    fonts: {
      sans: "'Poppins', system-ui, sans-serif",
      cursive: "'Dancing Script', cursive"
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      <style>
        {`
          :root {
            --color-navy: ${theme.colors.navy};
            --color-navy-light: ${theme.colors.navyLight};
            --color-gold: ${theme.colors.gold};
            --color-gold-light: ${theme.colors.goldLight};
            --color-white: ${theme.colors.white};
            --color-offwhite: ${theme.colors.offwhite};
          }
        `}
      </style>
      {children}
    </ThemeContext.Provider>
  );
};