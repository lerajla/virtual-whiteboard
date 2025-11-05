export function initializeCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  
  // Set canvas size to match display size
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  
  // Set white background
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function getMousePos(canvas, e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}

export function startDrawing(canvas, e, tool, color, brushSize) {
  const ctx = canvas.getContext('2d');
  const pos = getMousePos(canvas, e);
  
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  if (tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = brushSize * 5;
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
  }
}

export function draw(canvas, e) {
  const ctx = canvas.getContext('2d');
  const pos = getMousePos(canvas, e);
  
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

export function stopDrawing(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.closePath();
}