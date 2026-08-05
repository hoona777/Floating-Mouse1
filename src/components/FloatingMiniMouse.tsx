import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import {
  MousePointer,
  GripVertical,
  ChevronUp,
  ChevronDown,
  Minimize2,
  Maximize2,
  CornerDownLeft,
  Move,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface FloatingMiniMouseProps {
  language: Language;
  onMoveCursorDelta: (dx: number, dy: number) => void;
  onLeftClick: () => void;
  onRightClick: () => void;
  onDoubleClick: () => void;
  onScroll: (direction: 'up' | 'down') => void;
  onStartDrag: () => void;
  onEndDrag: () => void;
  sensitivity: number;
  cursorX: number;
  cursorY: number;
}

export const FloatingMiniMouse: React.FC<FloatingMiniMouseProps> = ({
  language,
  onMoveCursorDelta,
  onLeftClick,
  onRightClick,
  onDoubleClick,
  onScroll,
  onStartDrag,
  onEndDrag,
  sensitivity,
  cursorX,
  cursorY,
}) => {
  // Widget screen position in percentage (x: 82%, y: 72% - default bottom right)
  const [widgetPos, setWidgetPos] = useState<{ x: number; y: number }>({ x: 82, y: 72 });
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isDraggingWidget, setIsDraggingWidget] = useState<boolean>(false);
  const [isDragLock, setIsDragLock] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ startTouchX: number; startTouchY: number; startPosX: number; startPosY: number }>({
    startTouchX: 0,
    startTouchY: 0,
    startPosX: 82,
    startPosY: 72,
  });

  const lastTrackpadTouchRef = useRef<{ x: number; y: number } | null>(null);

  // Widget Drag Handlers
  const handleWidgetPointerDown = (e: React.PointerEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsDraggingWidget(true);

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.PointerEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.PointerEvent).clientY;

    dragStartRef.current = {
      startTouchX: clientX,
      startTouchY: clientY,
      startPosX: widgetPos.x,
      startPosY: widgetPos.y,
    };
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent | TouchEvent) => {
      if (!isDraggingWidget) return;

      const clientX = 'touches' in e ? e.touches[0].clientX : (e as PointerEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as PointerEvent).clientY;

      const windowWidth = window.innerWidth || 360;
      const windowHeight = window.innerHeight || 640;

      const deltaX = ((clientX - dragStartRef.current.startTouchX) / windowWidth) * 100;
      const deltaY = ((clientY - dragStartRef.current.startTouchY) / windowHeight) * 100;

      const newX = Math.max(5, Math.min(92, dragStartRef.current.startPosX + deltaX));
      const newY = Math.max(5, Math.min(92, dragStartRef.current.startPosY + deltaY));

      setWidgetPos({ x: newX, y: newY });
    };

    const handlePointerUp = () => {
      if (isDraggingWidget) {
        setIsDraggingWidget(false);
      }
    };

    if (isDraggingWidget) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove);
      window.addEventListener('touchend', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [isDraggingWidget]);

  // Mini Trackpad touch moving inside expanded popover
  const handleMiniTrackpadTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    lastTrackpadTouchRef.current = { x: clientX, y: clientY };
  };

  const handleMiniTrackpadTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!lastTrackpadTouchRef.current) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const dx = (clientX - lastTrackpadTouchRef.current.x) * 0.18 * sensitivity;
    const dy = (clientY - lastTrackpadTouchRef.current.y) * 0.18 * sensitivity;

    onMoveCursorDelta(dx, dy);
    lastTrackpadTouchRef.current = { x: clientX, y: clientY };
  };

  const handleMiniTrackpadTouchEnd = () => {
    lastTrackpadTouchRef.current = null;
  };

  // Quick Snap Position
  const snapToCorner = (corner: 'TL' | 'TR' | 'BL' | 'BR') => {
    switch (corner) {
      case 'TL': setWidgetPos({ x: 12, y: 15 }); break;
      case 'TR': setWidgetPos({ x: 82, y: 15 }); break;
      case 'BL': setWidgetPos({ x: 12, y: 75 }); break;
      case 'BR': setWidgetPos({ x: 82, y: 75 }); break;
    }
  };

  const toggleDragLock = () => {
    if (isDragLock) {
      setIsDragLock(false);
      onEndDrag();
    } else {
      setIsDragLock(true);
      onStartDrag();
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute z-[9990] select-none transition-all duration-75"
      style={{
        left: `${widgetPos.x}%`,
        top: `${widgetPos.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Collapsed Movable Mini Mouse Button (The requested small movable mouse widget) */}
      {!isExpanded ? (
        <div className="relative group">
          {/* Main Drag Handle & Mini Bubble */}
          <div
            onPointerDown={handleWidgetPointerDown}
            onTouchStart={handleWidgetPointerDown}
            onClick={() => {
              if (!isDraggingWidget) setIsExpanded(true);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 bg-slate-900/90 hover:bg-slate-800 border-2 border-cyan-400/80 rounded-full shadow-2xl backdrop-blur-md cursor-grab active:cursor-grabbing transition-transform ${
              isDraggingWidget ? 'scale-110 shadow-cyan-500/50' : 'hover:scale-105'
            }`}
          >
            <GripVertical size={14} className="text-cyan-400 opacity-75" />
            <div className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow">
              <MousePointer size={14} className="fill-slate-950 stroke-slate-950" />
            </div>
            <span className="text-[11px] font-extrabold text-cyan-200 tracking-tight whitespace-nowrap">
              موس کوچک
            </span>
          </div>

          {/* Quick corner indicator badge */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-slate-400 font-semibold bg-slate-950/80 px-1.5 py-0.2 rounded border border-slate-800 whitespace-nowrap opacity-80">
            {t(language, 'dragMiniMouse')}
          </div>
        </div>
      ) : (
        /* Expanded Floating Control Window */
        <div className="w-56 bg-slate-900/95 border-2 border-cyan-500/70 rounded-2xl shadow-2xl backdrop-blur-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
          {/* Header Bar with Drag Handle & Close */}
          <div
            onPointerDown={handleWidgetPointerDown}
            onTouchStart={handleWidgetPointerDown}
            className="flex items-center justify-between p-2 bg-slate-800/90 border-b border-slate-700/80 cursor-grab active:cursor-grabbing"
          >
            <div className="flex items-center gap-1.5 text-cyan-300">
              <GripVertical size={14} className="text-cyan-400" />
              <MousePointer size={14} className="fill-cyan-400" />
              <span className="text-xs font-bold">{t(language, 'floatingMouse')}</span>
            </div>

            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Minimize2 size={14} />
            </button>
          </div>

          {/* Compact Mini Touchpad Surface */}
          <div
            onMouseDown={handleMiniTrackpadTouchStart}
            onMouseMove={handleMiniTrackpadTouchMove}
            onMouseUp={handleMiniTrackpadTouchEnd}
            onTouchStart={handleMiniTrackpadTouchStart}
            onTouchMove={handleMiniTrackpadTouchMove}
            onTouchEnd={handleMiniTrackpadTouchEnd}
            className="w-full h-24 bg-slate-950/80 m-0 border-b border-slate-800 flex flex-col items-center justify-center relative group cursor-crosshair touch-none overflow-hidden"
          >
            {/* Grid accent line */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
            
            <Move size={20} className="text-cyan-400/40 animate-pulse pointer-events-none" />
            <span className="text-[10px] font-bold text-slate-400 pointer-events-none mt-1">
              {t(language, 'miniPad')}
            </span>
            <span className="text-[9px] text-slate-500 pointer-events-none">
              (X: {cursorX.toFixed(0)}%, Y: {cursorY.toFixed(0)}%)
            </span>
          </div>

          {/* Quick Action Buttons */}
          <div className="p-2 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-1.5">
              {/* Left Click */}
              <button
                onClick={onLeftClick}
                className="py-2 px-2 bg-emerald-500/20 border border-emerald-400/50 hover:bg-emerald-500/30 text-emerald-300 font-extrabold rounded-xl text-center active:scale-95 transition-transform shadow-sm"
              >
                {t(language, 'leftClick')} (L)
              </button>

              {/* Right Click */}
              <button
                onClick={onRightClick}
                className="py-2 px-2 bg-rose-500/20 border border-rose-400/50 hover:bg-rose-500/30 text-rose-300 font-extrabold rounded-xl text-center active:scale-95 transition-transform shadow-sm"
              >
                {t(language, 'rightClick')} (R)
              </button>
            </div>

            {/* Secondary Row: Double Click & Drag Lock */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={onDoubleClick}
                className="py-1.5 px-2 bg-cyan-500/20 border border-cyan-400/50 hover:bg-cyan-500/30 text-cyan-200 font-bold rounded-xl text-center active:scale-95 transition-all text-[11px]"
              >
                دو کلیک (2x)
              </button>

              <button
                onClick={toggleDragLock}
                className={`py-1.5 px-2 border font-bold rounded-xl text-center active:scale-95 transition-all text-[11px] ${
                  isDragLock
                    ? 'bg-amber-500 text-slate-950 border-amber-400 animate-pulse'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                }`}
              >
                {isDragLock ? 'رهاسازی درگ' : 'قفل درگ (Hold)'}
              </button>
            </div>

            {/* Scroll Up / Down Controls */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => onScroll('up')}
                className="flex-1 flex items-center justify-center gap-1 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 text-[11px] font-bold"
              >
                <ChevronUp size={14} className="text-cyan-400" />
                <span>{t(language, 'scrollUp')}</span>
              </button>

              <button
                onClick={() => onScroll('down')}
                className="flex-1 flex items-center justify-center gap-1 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 text-[11px] font-bold"
              >
                <ChevronDown size={14} className="text-cyan-400" />
                <span>{t(language, 'scrollDown')}</span>
              </button>
            </div>

            {/* Corner Snap Actions */}
            <div className="pt-1 border-t border-slate-800 flex items-center justify-between text-[10px]">
              <span className="text-slate-400 font-semibold">{t(language, 'snapCorner')}:</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => snapToCorner('TL')}
                  className="px-1.5 py-0.5 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-300 rounded text-slate-300"
                  title={t(language, 'snapTL')}
                >
                  ↖
                </button>
                <button
                  onClick={() => snapToCorner('TR')}
                  className="px-1.5 py-0.5 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-300 rounded text-slate-300"
                  title={t(language, 'snapTR')}
                >
                  ↗
                </button>
                <button
                  onClick={() => snapToCorner('BL')}
                  className="px-1.5 py-0.5 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-300 rounded text-slate-300"
                  title={t(language, 'snapBL')}
                >
                  ↙
                </button>
                <button
                  onClick={() => snapToCorner('BR')}
                  className="px-1.5 py-0.5 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-300 rounded text-slate-300"
                  title={t(language, 'snapBR')}
                >
                  ↘
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
