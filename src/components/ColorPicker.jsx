import React from 'react';

const PRESET_COLORS = [
  '#000000', // Black
  '#FF0000', // Red
  '#00FF00', // Green
  '#0000FF', // Blue
  '#FFFF00', // Yellow
  '#FF00FF', // Magenta
  '#00FFFF', // Cyan
  '#FFA500', // Orange
  '#800080', // Purple
  '#FFC0CB', // Pink
];

export default function ColorPicker({ color, setColor }) {
  return (
    <div className="flex gap-2 items-center">
      <span className="text-sm font-medium">Color:</span>
      <div className="flex gap-2">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-8 h-8 rounded border-2 transition-all ${
              color === c ? 'border-gray-800 scale-110' : 'border-gray-300 hover:scale-105'
            }`}
            style={{ backgroundColor: c }}
            title={c}
          />
        ))}
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-2 border-gray-300"
          title="Custom color"
        />
      </div>
    </div>
  );
}