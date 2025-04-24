import React, { useState, useEffect } from 'react';
import './landing.css';

export const RandomEmojiCarousels = () => {
  const [randomEmoji, setRandomEmoji] = useState(null);

  useEffect(() => {
    const fetchRandom = async () => {
      const response = await fetch('https://hemoj.onrender.com/api/random');
      const data = await response.json();
      setRandomEmoji(data);
    };
    
    fetchRandom();
  }, []);

  return (
    <div className="random-page">
      {randomEmoji && (
        <div className="random-item">
          <div className="emoji">{randomEmoji.emoji}</div>
          <div className="text">{randomEmoji.text}</div>
        </div>
      )}
    </div>
  );
};

