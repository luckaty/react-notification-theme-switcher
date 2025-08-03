import React, { useContext } from 'react';
import ThemeProvider from './context/ThemeProvider';
import { ThemeContext } from './context/ThemeContext';
import Notification from './components/Notification';

function Main() {
  const [theme, dispatch] = useContext(ThemeContext);

  return (
    <div className={theme === 'dark' ? 'bg-gray-900 text-white min-h-screen' : 'bg-white text-black min-h-screen'}>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-3xl font-bold mb-4">React Theme + Notification Demo</h1>
        <Notification message="This is a success message!" type="success" />
        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          className="mt-4 px-6 py-2 bg-blue-500 text-white rounded"
        >
          Toggle Theme (Current: {theme})
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Main />
    </ThemeProvider>
  );
}
