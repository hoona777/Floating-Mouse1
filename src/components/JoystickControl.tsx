import React, { useRef, useState, useEffect } from 'react';

interface JoystickControlProps {
  onMove: (dx: number, dy: number) => void;
  sensitivity: number;
}

export const JoystickControl: React.FC<JoystickControlProps> = ({ onMove, sensitivity }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      if (knobPos.x !== 0 || knobPos.y !== 0) {
        onMove(knobPos.x * sensitivity * 0.4, knobPos.y * sensitivity * 0.4);
      }
    }, 16); // ~60fps smooth loop

    return () => clearInterval(interval);
  }, [active, knobPos, onMove, sensitivity]);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setActive(true);
    updateKnob(e);
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!active) return;
    updateKnob(e);
  };

  const handleTouchEnd = () => {
    setActive(false);
    setKnobPos({ x: 0, y: 0 });
  };

  const updateKnob = (e: React.TouchEvent | React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;

    const maxRadius = rect.width / 2 - 24;
    const distance = Math.hypot(deltaX, deltaY);
    const angle = Math.atan2(deltaY, deltaX);

    const clampedDist = Math.min(distance, maxRadius);
    const normX = (Math.cos(angle) * clampedDist) / maxRadius;
    const normY = (Math.sin(angle) * clampedDist) / maxRadius;

    setKnobPos({ x: normX, y: normY });
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
      className="relative w-36 h-36 rounded-full bg-slate-900/90 border-2 border-slate-700/80 shadow-2xl flex items-center justify-center touch-trackpad select-none"
    >
      {/* Outer crosshair markers */}
      <div className="absolute w-full h-[1px] bg-slate-800" />
      <div className="absolute h-full w-[1px] bg-slate-800" />

      {/* Dynamic Joystick Knob */}
      <div
        className={`w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-2 border-cyan-200 shadow-lg shadow-cyan-500/30 transition-transform duration-75 flex items-center justify-center ${
          active ? 'scale-110 shadow-cyan-400/50 ring-2 ring-cyan-400/50' : ''
        }`}
        style={{
          transform: `translate(${knobPos.x * 40}px, ${knobPos.y * 40}px)`,
        }}
      >
        <div className="w-5 h-5 rounded-full bg-white/40 border border-white/60" />
      </div>
    </div>
  );
};
