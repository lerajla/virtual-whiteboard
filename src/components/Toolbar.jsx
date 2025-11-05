import React from 'react';
import { Pencil, Eraser, Download, Trash2, Undo, Redo } from 'lucide-react';
import ColorPicker from './ColorPicker';

export default function Toolbar({
  tool,
  setTool,
  color,
  setColor,
  brushSize,
  setBrushSize,
  onUndo,
  onRedo,
  onClear,
  onDownload,
  canUndo,
  canRedo
}) {
  return (
    <div className="bg-white shadow-md p-4 flex items-center gap-4 flex-wrap">
      {/* Tool Selection */}
      <div className="flex gap-2">
        <button
          onClick={() => setTool('pen')}
          className={`p-2 rounded transition-colors ${
            tool === 'pen' ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
          }`}
          title="Pen"
        >
          <Pencil size={20} />
        </button>
        <button
          onClick={() => setTool('eraser')}
          className={`p-2 rounded transition-colors ${
            tool === 'eraser' ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
          }`}
          title="Eraser"
        >
          <Eraser size={20} />
        </button>
      </div>

      <div className="h-8 w-px bg-gray-300" />

      {/* Brush Size */}
      <div className="flex gap-2 items-center">
        <span className="text-sm font-medium">Size:</span>
        <input
          type="range"
          min="1"
          max="20"
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-24"
        />
        <span className="text-sm w-8">{brushSize}</span>
      </div>

      <div className="h-8 w-px bg-gray-300" />

      {/* Color Picker */}
      <ColorPicker color={color} setColor={setColor} />

      <div className="h-8 w-px bg-gray-300" />

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="p-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Undo"
        >
          <Undo size={20} />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="p-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Redo"
        >
          <Redo size={20} />
        </button>
        <button
          onClick={onClear}
          className="p-2 rounded bg-red-500 text-white hover:bg-red-600 transition-colors"
          title="Clear canvas"
        >
          <Trash2 size={20} />
        </button>
        <button
          onClick={onDownload}
          className="p-2 rounded bg-green-500 text-white hover:bg-green-600 transition-colors"
          title="Download"
        >
          <Download size={20} />
        </button>
      </div>
    </div>
  );
}