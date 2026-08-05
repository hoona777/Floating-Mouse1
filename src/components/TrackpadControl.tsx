import React, { useRef, useState, useEffect } from 'react';
import { ControlMode, Language } from '../types';
import { t } from '../lib/translations';
import { JoystickControl } from './JoystickControl';
import {
  MousePointer,
  Compass,
  Smartphone,
  SlidersHorizontal,
  Move,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

interface TrackpadControlProps {
  language: Language;
  mode: ControlMode;
  onModeChange: (mode: ControlMode) => void;
  onMoveCursorDelta: (dx: number, dy: number) => void;
  onSetCursorPosition: (x: number, y: number) => void;
  onLeftClick: () => void;
  onRightClick: () => void;
  onDoubleClick: () => void;
  onMiddleClick: () => void;
  onScroll: (direction: 'up' | 'down') => void;
  onStartDrag: () => void;
  onEndDrag: () => void;
  isDragging?: boolean;
  sensitivity: number;
  vibrationEnabled: boolean;
  vibrationIntensity: number;
}

export const TrackpadControl: React.FC<TrackpadControlProps> = ({
  language,
  mode,
  onModeChange,
  onMoveCursorDelta,
  onSetCursorPosition,
  onLeftClick,
  onRightClick,
  onDoubleClick,
  onMiddleClick,
  onScroll,
  onStartDrag,
  onEndDrag,
  isDragging = false,
  sensitivity,
  vibrationEnabled,
  vibrationIntensity,
}) => {
  const trackpadRef = useRef<HTMLDivElement | null>(null);
  const touchStartPos = useRef<{ x: number; y: number; time: number } | null>(null);
  const touchCount = useRef<number>(0);

  const triggerHaptic = (ms?: number) => {
    if (vibrationEnabled && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms || vibrationIntensity || 30);
      } catch {
        // ignore if not supported in iframe
      }
    }
  };

  // Touchpad touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchCount.current = e.touches.length;
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      touchStartPos.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };

      if (mode === 'direct' && trackpadRef.current) {
        const rect = trackpadRef.current.getBoundingClientRect();
        const relativeX = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
        const relativeY = Math.max(0, Math.min(100, ((touch.clientY - rect.top) / rect.height) * 100));
        onSetCursorPosition(relativeX, relativeY);
      }
    } else if (e.touches.length === 2) {
      // 2 finger tap for Right Click trigger
      triggerHaptic(50);
      onRightClick();
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartPos.current || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = (touch.clientX - touchStartPos.current.x) * sensitivity * 0.45;
    const dy = (touch.clientY - touchStartPos.current.y) * sensitivity * 0.45;

    if (mode === 'trackpad' || mode === 'gyro') {
      onMoveCursorDelta(dx, dy);
    } else if (mode === 'direct' && trackpadRef.current) {
      const rect = trackpadRef.current.getBoundingClientRect();
      const relativeX = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
      const relativeY = Math.max(0, Math.min(100, ((touch.clientY - rect.top) / rect.height) * 100));
      onSetCursorPosition(relativeX, relativeY);
    }

    touchStartPos.current = { x: touch.clientX, y: touch.clientY, time: touchStartPos.current.time };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const duration = Date.now() - touchStartPos.current.time;

    // Short tap = left click (if single finger)
    if (duration < 220 && touchCount.current === 1) {
      triggerHaptic(30);
      onLeftClick();
    }

    touchStartPos.current = null;
    touchCount.current = 0;
  };

  // Gyro / Device orientation handler
  useEffect(() => {
    if (mode !== 'gyro') return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        const dx = (e.gamma / 5) * sensitivity;
        const dy = ((e.beta - 45) / 5) * sensitivity;
        onMoveCursorDelta(dx, dy);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [mode, sensitivity, onMoveCursorDelta]);

  return (
    <div className="w-full h-full flex flex-col bg-slate-950 p-3 gap-2 select-none border-t border-slate-800">
      {/* Control Mode Bar */}
      <div className="flex items-center justify-between bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
        <button
          onClick={() => {
            onModeChange('trackpad');
            triggerHaptic(20);
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            mode === 'trackpad'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MousePointer size={14} />
          <span>{t(language, 'trackpad')}</span>
        </button>

        <button
          onClick={() => {
            onModeChange('direct');
            triggerHaptic(20);
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            mode === 'direct'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Move size={14} />
          <span>{t(language, 'directTouch')}</span>
        </button>

        <button
          onClick={() => {
            onModeChange('joystick');
            triggerHaptic(20);
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            mode === 'joystick'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass size={14} />
          <span>{t(language, 'joystick')}</span>
        </button>

        <button
          onClick={() => {
            onModeChange('gyro');
            triggerHaptic(20);
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            mode === 'gyro'
              ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone size={14} />
          <span>{t(language, 'gyro')}</span>
        </button>
      </div>

      {/* Main Control Area */}
      <div className="flex-1 flex gap-2 min-h-0">
        {/* Trackpad / Joystick Zone */}
        <div
          ref={trackpadRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="flex-1 relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden touch-trackpad shadow-inner"
        >
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 pointer-events-none" />

          {mode === 'joystick' ? (
            <JoystickControl onMove={onMoveCursorDelta} sensitivity={sensitivity} />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-600 gap-1 pointer-events-none">
              <MousePointer size={28} className="text-slate-500 opacity-60" />
              <span className="text-[11px] font-medium text-slate-400">
                {mode === 'trackpad'
                  ? language === 'fa'
                    ? 'برای حرکت فلش انگشت خود را بکشید'
                    : 'Swipe to move pointer'
                  : mode === 'direct'
                  ? language === 'fa'
                    ? 'لمس مستقیم هر نقطه'
                    : 'Tap location directly'
                  : language === 'fa'
                  ? 'گوشی را کج کنید تا فلش حرکت کند'
                  : 'Tilt device to move pointer'}
              </span>
              <span className="text-[10px] text-slate-500">
                {language === 'fa' ? '۱ ضربه = کلیک چپ | ۲ انگشت = کلیک راست' : '1 tap = Left Click | 2 fingers = Right Click'}
              </span>

              {isDragging && (
                <div className="mt-2 px-3 py-1 bg-amber-500/90 text-slate-950 font-black text-[11px] rounded-full animate-bounce shadow-lg shadow-amber-500/40">
                  🔥 در حال جابجایی عنصر انتخاب شده...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Vertical Scroll Wheel */}
        <div className="w-12 flex flex-col items-center justify-between bg-slate-900 rounded-2xl border border-slate-800 p-1">
          <button
            onClick={() => {
              onScroll('up');
              triggerHaptic(15);
            }}
            className="w-full py-2 bg-slate-800/80 hover:bg-slate-700 rounded-xl text-cyan-400 flex items-center justify-center transition-all active:scale-95"
            title={t(language, 'scrollUp')}
          >
            <ChevronUp size={18} />
          </button>

          <div className="text-[9px] font-bold text-slate-500 rotate-90 my-1 uppercase tracking-wider">
            {t(language, 'scroll')}
          </div>

          <button
            onClick={() => {
              onScroll('down');
              triggerHaptic(15);
            }}
            className="w-full py-2 bg-slate-800/80 hover:bg-slate-700 rounded-xl text-cyan-400 flex items-center justify-center transition-all active:scale-95"
            title={t(language, 'scrollDown')}
          >
            <ChevronDown size={18} />
          </button>
        </div>
      </div>

      {/* Primary Control Buttons Row (کلیک چپ، نگه داشتن/درگ، کلیک وسط، کلیک راست) */}
      <div className="h-16 flex gap-1.5">
        {/* LEFT CLICK BUTTON (کلیک چپ) */}
        <button
          onClick={() => {
            triggerHaptic(35);
            onLeftClick();
          }}
          className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-[0.98] text-white rounded-2xl font-black text-xs sm:text-sm flex flex-col items-center justify-center border border-emerald-400/30 shadow-lg shadow-emerald-950/40 transition-all"
        >
          <span className="font-black tracking-wide">{t(language, 'leftClick')}</span>
          <span className="text-[9px] font-normal text-emerald-200 opacity-90">Left Click</span>
        </button>

        {/* DRAG & HOLD BUTTON (نگه داشتن و جابجایی) */}
        <button
          onClick={() => {
            triggerHaptic(40);
            if (isDragging) {
              onEndDrag();
            } else {
              onStartDrag();
            }
          }}
          className={`flex-1 rounded-2xl font-black text-xs sm:text-sm flex flex-col items-center justify-center border transition-all active:scale-[0.98] ${
            isDragging
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/50 animate-pulse'
              : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-500/40 shadow-md'
          }`}
          title="نگه داشتن کلیک چپ برای درگ و جابجایی وسایل"
        >
          <span className="font-black tracking-wide">
            {isDragging ? 'رهاسازی (Release)' : 'جابجایی / درگ'}
          </span>
          <span className="text-[9px] font-normal opacity-90">
            {isDragging ? '🔥 در حال درگ' : 'Hold & Move'}
          </span>
        </button>

        {/* MIDDLE CLICK */}
        <button
          onClick={() => {
            triggerHaptic(25);
            onMiddleClick();
          }}
          className="w-12 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl font-bold text-xs flex flex-col items-center justify-center border border-slate-700 active:scale-95 transition-all"
          title={t(language, 'middleClick')}
        >
          <span className="text-[11px] font-bold">وسط</span>
          <span className="text-[9px] text-slate-400">Mid</span>
        </button>

        {/* RIGHT CLICK BUTTON (کلیک راست) */}
        <button
          onClick={() => {
            triggerHaptic(45);
            onRightClick();
          }}
          className="flex-1 bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 active:scale-[0.98] text-white rounded-2xl font-black text-xs sm:text-sm flex flex-col items-center justify-center border border-rose-400/30 shadow-lg shadow-rose-950/40 transition-all"
        >
          <span className="font-black tracking-wide">{t(language, 'rightClick')}</span>
          <span className="text-[9px] font-normal text-rose-200 opacity-90">Right Click</span>
        </button>
      </div>
    </div>
  );
};
