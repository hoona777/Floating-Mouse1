import React, { useEffect, useState } from 'react';
import { CursorSkin, CursorSize } from '../types';
import { MousePointer, Crosshair, Sparkles, Hand, CircleDot, Disc } from 'lucide-react';

interface CursorProps {
  x: number;
  y: number;
  skin: CursorSkin;
  size: CursorSize;
  isLeftPressed: boolean;
  isRightPressed: boolean;
  isDragging: boolean;
  trailEnabled: boolean;
  trailColor: string;
  clickAnimation: { x: number; y: number; type: 'left' | 'right' | 'double'; id: number } | null;
}

export const Cursor: React.FC<CursorProps> = ({
  x,
  y,
  skin,
  size,
  isLeftPressed,
  isRightPressed,
  isDragging,
  trailEnabled,
  trailColor,
  clickAnimation,
}) => {
  const [trails, setTrails] = useState<{ id: number; x: number; y: number }[]>([]);

  // Scale map
  const sizeMap: Record<CursorSize, number> = {
    small: 18,
    medium: 26,
    large: 36,
    xlarge: 48,
  };

  const cursorPixelSize = sizeMap[size];

  // Track cursor trails
  useEffect(() => {
    if (!trailEnabled) return;

    const id = Date.now() + Math.random();
    setTrails((prev) => [...prev.slice(-8), { id, x, y }]);

    const timer = setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, 400);

    return () => clearTimeout(timer);
  }, [x, y, trailEnabled]);

  // Render skin SVG or icon
  const renderCursorGraphic = () => {
    switch (skin) {
      case 'crosshair':
        return (
          <Crosshair
            size={cursorPixelSize}
            className={`transition-transform duration-75 ${
              isLeftPressed ? 'text-emerald-400 scale-90' : isRightPressed ? 'text-rose-400 scale-90' : 'text-cyan-400'
            }`}
          />
        );

      case 'neon':
        return (
          <div className="relative">
            <MousePointer
              size={cursorPixelSize}
              className={`fill-cyan-400 stroke-cyan-200 animate-rgb-glow transition-transform duration-75 ${
                isLeftPressed ? 'scale-90 opacity-90' : ''
              }`}
            />
            <Sparkles size={12} className="absolute -top-1 -right-1 text-amber-300 animate-spin" />
          </div>
        );

      case 'retro':
        return (
          <svg width={cursorPixelSize} height={cursorPixelSize} viewBox="0 0 24 24" fill="none">
            <path
              d="M3 3L10.07 19.97L12.58 13.58L18.97 11.07L3 3Z"
              fill="#000000"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinejoin="miter"
            />
          </svg>
        );

      case 'gamer':
        return (
          <div className="relative">
            <MousePointer
              size={cursorPixelSize}
              className={`fill-purple-600 stroke-pink-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)] transition-transform duration-75 ${
                isLeftPressed ? 'scale-90 text-purple-300' : isRightPressed ? 'text-pink-300' : ''
              }`}
            />
            <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-pink-500 animate-ping" />
          </div>
        );

      case 'laser':
        return (
          <div className="relative flex items-center justify-center">
            <CircleDot size={cursorPixelSize} className="text-red-500 animate-pulse drop-shadow-[0_0_10px_#ef4444]" />
            <Disc size={cursorPixelSize / 2} className="absolute text-red-300 fill-red-600" />
          </div>
        );

      case 'hand':
        return (
          <Hand
            size={cursorPixelSize}
            className={`fill-amber-100 stroke-amber-800 transition-transform duration-75 ${
              isLeftPressed || isDragging ? 'scale-90 -rotate-12 fill-amber-300' : 'hover:scale-105'
            }`}
          />
        );

      case 'standard':
      default:
        return (
          <svg
            width={cursorPixelSize}
            height={cursorPixelSize}
            viewBox="0 0 24 24"
            fill="none"
            className={`drop-shadow-md transition-transform duration-75 ${
              isLeftPressed ? 'scale-90' : isRightPressed ? 'scale-95' : ''
            }`}
          >
            <path
              d="M4.5 3.5L11.5 20.5L14.25 13.75L21 11L4.5 3.5Z"
              fill={isLeftPressed ? '#10b981' : isRightPressed ? '#ef4444' : '#ffffff'}
              stroke="#0f172a"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <>
      {/* Glow Trail */}
      {trailEnabled &&
        trails.map((t, idx) => (
          <div
            key={t.id}
            className="cursor-trail"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              width: `${(idx + 1) * 3}px`,
              height: `${(idx + 1) * 3}px`,
              backgroundColor: trailColor || '#06b6d4',
              opacity: (idx + 1) / 10,
              boxShadow: `0 0 6px ${trailColor || '#06b6d4'}`,
            }}
          />
        ))}

      {/* Primary Floating Cursor Arrow */}
      <div
        className="pointer-events-none absolute z-[9999] transition-transform duration-75 ease-out select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          transform: 'translate(-20%, -10%)',
        }}
      >
        {renderCursorGraphic()}

        {/* Drag indicator badge */}
        {isDragging && (
          <div className="absolute -bottom-4 left-4 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
            جابجایی / Drag
          </div>
        )}
      </div>

      {/* Click Visual Ripple Animations */}
      {clickAnimation && (
        <div
          key={clickAnimation.id}
          className="pointer-events-none absolute z-40 transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${clickAnimation.x}%`, top: `${clickAnimation.y}%` }}
        >
          {clickAnimation.type === 'left' && (
            <div className="w-10 h-10 rounded-full border-2 border-emerald-400 bg-emerald-400/20 animate-ping" />
          )}

          {clickAnimation.type === 'right' && (
            <div className="w-12 h-12 rounded-full border-2 border-rose-500 bg-rose-500/20 animate-ping" />
          )}

          {clickAnimation.type === 'double' && (
            <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-cyan-400 bg-cyan-400/20 animate-ping" />
              <div className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300 animate-ping" />
            </div>
          )}
        </div>
      )}
    </>
  );
};
