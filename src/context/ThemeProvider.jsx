// File: src/context/ThemeProvider.jsx
import React, { useReducer, useEffect } from 'react';
import { ThemeContext } from './ThemeContext';
import { themeReducer } from './themeReducer';

const initialTheme = localStorage.getItem('theme') || 'light';

export default function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(themeReducer, initialTheme);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={[theme, dispatch]}>
      {children}
    </ThemeContext.Provider>
  );
}
