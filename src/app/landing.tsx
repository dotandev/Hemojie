import React, { useState } from 'react';
import './landing.css';
import { TextInput } from './components/text';
import { Picker } from './components/picker';
import { Display } from './components/display';
import { RandomEmojiCarousels } from './randoms/components/random';

export const Landing = () => {
  const [result, setResult] = useState({ emoji: '', text: '' });

  const handleEmojiSelect = async (emoji: string) => {
    const response = await fetch('https://hemoj.onrender.com/api/emoji', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emoji: emoji.native, locale: 'en' }),
    });
    const data = await response.json();
    setResult({ text: data.text || 'No match found.', emoji: '' });
  };

  const handleTextSubmit = async (text: string) => {
    const response = await fetch('https://hemoj.onrender.com/api/text', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, locale: 'en' }),
    });
    const data = await response.json();
    setResult({ text: '', emoji: data.emoji || 'No match found.' });
  };

  return (
    <div className="app">
      <h1>Emoji Converter</h1>
      <div className="converter">
        <Picker onEmojiSelect={handleEmojiSelect} />
        <TextInput onTextSubmit={handleTextSubmit} />
        <Display emoji={result.emoji} text={result.text} />
      </div>
      <RandomEmojiCarousels />
    </div>
  );
};

