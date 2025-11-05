import React, { useRef, useState } from 'react';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import useHistory from './hooks/useHistory';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(2);
  const { history, historyStep, saveToHistory, undo, redo } = useHistory(canvasRef);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveToHistory();
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `whiteboard-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="app">
      <Toolbar
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        brushSize={brushSize}
        setBrushSize={setBrushSize}
        onUndo={undo}
        onRedo={redo}
        onClear={clearCanvas}
        onDownload={downloadImage}
        canUndo={historyStep > 0}
        canRedo={historyStep < history.length - 1}
      />
      <Canvas
        ref={canvasRef}
        tool={tool}
        color={color}
        brushSize={brushSize}
        onDrawingComplete={saveToHistory}
      />
    </div>
  );
}

export default App;