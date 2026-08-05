import React, { useRef, useEffect, useState } from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import { Palette, Trash2, Eraser, Download, Brush } from 'lucide-react';

interface PaintCanvasProps {
  language: Language;
  cursorX: number; // 0 to 100 percentage
  cursorY: number; // 0 to 100 percentage
  isLeftPressed: boolean;
  isDragging?: boolean;
}

export const PaintCanvas: React.FC<PaintCanvasProps> = ({
  language,
  cursorX,
  cursorY,
  isLeftPressed,
  isDragging = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [color, setColor] = useState('#06b6d4');
  const [brushSize, setBrushSize] = useState(6);
  const [isEraser, setIsEraser] = useState(false);
  const prevPosRef = useRef<{ x: number; y: number } | null>(null);

  const colors = ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#000000', '#ffffff'];

  // Handle canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  // Draw logic based on mouse state & coordinates
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Convert percentage cursor position to pixel coordinate
    const currentX = (cursorX / 100) * canvas.width;
    const currentY = (cursorY / 100) * canvas.height;

    const isDrawingActive = isLeftPressed || isDragging;

    if (isDrawingActive) {
      if (prevPosRef.current) {
        ctx.beginPath();
        ctx.moveTo(prevPosRef.current.x, prevPosRef.current.y);
        ctx.lineTo(currentX, currentY);
        ctx.strokeStyle = isEraser ? '#1e293b' : color;
        ctx.lineWidth = isEraser ? brushSize * 3 : brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
      prevPosRef.current = { x: currentX, y: currentY };
    } else {
      prevPosRef.current = null;
    }
  }, [cursorX, cursorY, isLeftPressed, isDragging, color, brushSize, isEraser]);

  // Clear canvas
  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="w-full h-full relative flex flex-col bg-slate-900 overflow-hidden select-none">
      {/* Top toolbar */}
      <div className="flex items-center justify-between p-2 bg-slate-800/90 border-b border-slate-700 z-10 text-xs">
        <div className="flex items-center gap-2">
          <Palette size={16} className="text-cyan-400" />
          <span className="font-bold text-slate-200">{t(language, 'paintApp')}</span>
        </div>

        {/* Color pickers */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => {
                setColor(c);
                setIsEraser(false);
              }}
              className={`w-5 h-5 rounded-full border border-white/20 transition-transform ${
                color === c && !isEraser ? 'scale-125 border-cyan-400 ring-2 ring-cyan-400/50' : 'hover:scale-110'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Tools */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEraser(!isEraser)}
            className={`p-1.5 rounded-lg border transition-all ${
              isEraser ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold' : 'bg-slate-700 text-slate-300 border-slate-600'
            }`}
            title="Eraser"
          >
            <Eraser size={14} />
          </button>

          <button
            onClick={handleClear}
            className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 transition-all"
            title="Clear"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Canvas View */}
      <div ref={containerRef} className="w-full flex-1 relative bg-slate-800">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Drawing hint */}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 text-cyan-300 border border-cyan-500/30 text-[11px] px-3 py-1 rounded-full backdrop-blur-sm pointer-events-none">
          {language === 'fa' ? 'کلیک چپ را نگه دارید و موس را حرکت دهید تا نقاشی بکشید' : 'Hold Left Click & move mouse to paint!'}
        </div>
      </div>
    </div>
  );
};
