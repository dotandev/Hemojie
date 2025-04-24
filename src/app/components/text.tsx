import React, { useState } from 'react';
import './landing.css';

export interface TextInputProps {
    value: string;
    onChange: (text: string) => void; 
    onSubmit: () => void; 
  }

export const TextInput = ({ onTextSubmit }) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    onTextSubmit(text);
  };

  return (
    <div className="text-input">
      <input 
        type="text" 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      />
      <button onClick={handleSubmit}>Convert</button>
    </div>
  );
};

