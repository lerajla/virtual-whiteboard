import { useState, useCallback } from 'react';

export default function useCanvas() {
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(2);

  const resetToDefaults = useCallback(() => {
    setTool('pen');
    setColor('#000000');
    setBrushSize(2);
  }, []);

  return {
    tool,
    setTool,
    color,
    setColor,
    brushSize,
    setBrushSize,
    resetToDefaults
  };
}