import React, { useRef, useEffect, forwardRef } from 'react';
import { initializeCanvas, startDrawing, draw, stopDrawing } from '../utils/canvasHelpers';

const Canvas = forwardRef(({ tool, color, brushSize, onDrawingComplete }, ref) => {
  const isDrawingRef = useRef(false);

  useEffect(() => {
    if (ref.current) {
      initializeCanvas(ref.current);
    }
  }, [ref]);

  const handleMouseDown = (e) => {
    isDrawingRef.current = true;
    startDrawing(ref.current, e, tool, color, brushSize);
  };

  const handleMouseMove = (e) => {
    if (isDrawingRef.current) {
      draw(ref.current, e);
    }
  };

  const handleMouseUp = () => {
    if (isDrawingRef.current) {
      stopDrawing(ref.current);
      isDrawingRef.current = false;
      onDrawingComplete();
    }
  };

  const handleMouseLeave = () => {
    if (isDrawingRef.current) {
      stopDrawing(ref.current);
      isDrawingRef.current = false;
      onDrawingComplete();
    }
  };

  return (
    <div className="flex-1 p-4">
      <canvas
        ref={ref}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full bg-white rounded-lg shadow-lg cursor-crosshair"
      />
    </div>
  );
});

Canvas.displayName = 'Canvas';

export default Canvas;