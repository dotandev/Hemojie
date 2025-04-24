import React, { useState } from 'react';
import './landing.css';

export const Display = ({ emoji, text }) => {
  return (
    <div className="output-display">
      {emoji && <div className="emoji-output">{emoji}</div>}
      {text && <div className="text-output">{text}</div>}
    </div>
  );
};

