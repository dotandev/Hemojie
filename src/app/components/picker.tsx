import React, { useState } from 'react';
import { Picker as EmojiMartPicker, Data } from 'emoji-mart';
import data from '@emoji-mart/data'
import 'emoji-mart/css/emoji-mart.css';
import './landing.css';

export interface PickerProps {
    selectedEmoji: string;
    onEmojiSelect: (emoji: string) => void;
}


new EmojiMartPicker({ data })


export const Picker: React.FC<PickerProps> = ({ onEmojiSelect }) => {
    return (
        <div className="emoji-picker">
            <EmojiMartPicker
                data={data}
                emoji={selectedEmoji}
                onSelect={(emoji: Data) => onEmojiSelect(emoji.)}
            />
        </div>
    );
};

