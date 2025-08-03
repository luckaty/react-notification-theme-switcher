import React, { useState } from 'react';

export default function Notification({ message, type }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={`p-4 rounded shadow-md mb-4 text-white ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button onClick={() => setVisible(false)} aria-label="close">✕</button>
      </div>
    </div>
  );
}