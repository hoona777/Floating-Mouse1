import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import { Target, Trophy, RotateCcw, Zap, MousePointerClick } from 'lucide-react';

interface ClickTestGameProps {
  language: Language;
  cursorX: number; // 0 to 100 percentage
  cursorY: number; // 0 to 100 percentage
  lastClick: { type: 'left' | 'right' | 'double'; timestamp: number } | null;
}

interface TargetItem {
  id: number;
  x: number; // %
  y: number; // %
  requiredClick: 'left' | 'right' | 'double';
  size: number;
}

export const ClickTestGame: React.FC<ClickTestGameProps> = ({
  language,
  cursorX,
  cursorY,
  lastClick,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [leftClicks, setLeftClicks] = useState(0);
  const [rightClicks, setRightClicks] = useState(0);
  const [target, setTarget] = useState<TargetItem | null>(null);
  const [highScore, setHighScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Spawn new target
  const spawnTarget = () => {
    const types: ('left' | 'right' | 'double')[] = ['left', 'left', 'right', 'right', 'double'];
    const requiredClick = types[Math.floor(Math.random() * types.length)];
    const newTarget: TargetItem = {
      id: Date.now(),
      x: Math.floor(Math.random() * 70) + 15,
      y: Math.floor(Math.random() * 65) + 15,
      requiredClick,
      size: Math.floor(Math.random() * 15) + 35,
    };
    setTarget(newTarget);
  };

  // Start game
  const startGame = () => {
    setIsPlaying(true);
    setTimeLeft(15);
    setScore(0);
    setLeftClicks(0);
    setRightClicks(0);
    setFeedback(null);
    spawnTarget();
  };

  // Countdown timer
  useEffect(() => {
    if (!isPlaying) return;
    if (timeLeft <= 0) {
      setIsPlaying(false);
      setTarget(null);
      if (score > highScore) {
        setHighScore(score);
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score, highScore]);

  // Handle click detection when cursor is over target
  useEffect(() => {
    if (!isPlaying || !target || !lastClick) return;

    // Check hit radius (convert cursor % to approximate radius)
    const distance = Math.hypot(cursorX - target.x, cursorY - target.y);
    const hitRadius = 10; // % radius tolerance

    if (distance <= hitRadius) {
      if (lastClick.type === target.requiredClick) {
        // Successful hit
        const points = target.requiredClick === 'double' ? 3 : target.requiredClick === 'right' ? 2 : 1;
        setScore((prev) => prev + points);

        if (lastClick.type === 'left') setLeftClicks((prev) => prev + 1);
        if (lastClick.type === 'right') setRightClicks((prev) => prev + 1);

        setFeedback(language === 'fa' ? '+عالی!' : '+Great!');
        setTimeout(() => setFeedback(null), 400);

        spawnTarget();
      } else {
        setFeedback(language === 'fa' ? 'نوع کلیک اشتباه!' : 'Wrong click type!');
        setTimeout(() => setFeedback(null), 500);
      }
    }
  }, [lastClick, cursorX, cursorY, isPlaying, target, language]);

  const cps = ((leftClicks + rightClicks) / (15 - timeLeft || 1)).toFixed(1);

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-between p-4 bg-slate-900 text-white select-none overflow-hidden">
      {/* Game Header Metrics */}
      <div className="w-full flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <Zap className="text-amber-400 animate-bounce" size={20} />
          <div>
            <div className="text-[10px] text-slate-400">{t(language, 'startTest')}</div>
            <div className="text-lg font-extrabold text-amber-400">{score} {language === 'fa' ? 'امتیاز' : 'pts'}</div>
          </div>
        </div>

        <div className="text-center">
          <div className="text-xs text-slate-400 font-bold">{t(language, 'cpsScore')}</div>
          <div className="text-xl font-black text-cyan-400">{isPlaying ? cps : '0.0'}</div>
        </div>

        <div className="flex items-center gap-2">
          <Trophy className="text-yellow-400" size={20} />
          <div className="text-right">
            <div className="text-[10px] text-slate-400">رکورد / Best</div>
            <div className="text-lg font-bold text-yellow-400">{highScore}</div>
          </div>
        </div>
      </div>

      {/* Target Area */}
      <div className="w-full flex-1 relative flex items-center justify-center my-2">
        {!isPlaying ? (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-800/60 rounded-2xl border border-slate-700/60 max-w-sm">
            <Target size={48} className="text-cyan-400 mb-3 animate-pulse" />
            <h3 className="text-lg font-bold text-slate-100 mb-2">
              {language === 'fa' ? 'چالش سرعت و دقت کلیک موس' : 'Mouse Click Speed Challenge'}
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              {language === 'fa'
                ? 'با کلیک چپ و راست فلش موس را روی سیبل‌ها قرار دهید و کلیک کنید!'
                : 'Move the cursor arrow over targets and click accurately with left & right click buttons!'}
            </p>

            <div className="flex items-center justify-center gap-3 text-xs mb-5 w-full">
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-1 rounded">
                🔵 {t(language, 'leftClick')}
              </span>
              <span className="bg-rose-500/20 text-rose-400 border border-rose-500/40 px-2 py-1 rounded">
                🔴 {t(language, 'rightClick')}
              </span>
              <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 px-2 py-1 rounded">
                🟡 2x Click
              </span>
            </div>

            <button
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
            >
              <MousePointerClick size={20} />
              {t(language, 'startTest')}
            </button>
          </div>
        ) : (
          <>
            {/* Target item */}
            {target && (
              <div
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center font-black transition-all shadow-xl ${
                  target.requiredClick === 'left'
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-600 text-white border-2 border-white shadow-emerald-500/40 animate-pulse'
                    : target.requiredClick === 'right'
                    ? 'bg-gradient-to-br from-rose-500 to-red-700 text-white border-2 border-white shadow-rose-500/40 animate-pulse'
                    : 'bg-gradient-to-br from-amber-400 to-orange-600 text-slate-900 border-2 border-white shadow-amber-500/40 animate-ping'
                }`}
                style={{
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  width: `${target.size * 1.5}px`,
                  height: `${target.size * 1.5}px`,
                }}
              >
                <Target size={22} />
                <span className="text-[10px] font-extrabold uppercase mt-0.5">
                  {target.requiredClick === 'left'
                    ? t(language, 'leftClick')
                    : target.requiredClick === 'right'
                    ? t(language, 'rightClick')
                    : '2x Click'}
                </span>
              </div>
            )}

            {/* Feedback Pop */}
            {feedback && (
              <div className="absolute top-4 bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full font-black text-xs shadow-lg animate-bounce">
                {feedback}
              </div>
            )}

            {/* Remaining Time overlay */}
            <div className="absolute bottom-2 left-4 text-xs font-mono text-slate-400">
              ⏱️ {timeLeft}s
            </div>
          </>
        )}
      </div>

      {/* Footer stats */}
      {isPlaying && (
        <div className="w-full flex items-center justify-around text-xs text-slate-400 bg-slate-800/40 py-2 rounded-lg">
          <div>
            🔵 {t(language, 'clickLeftCount')} <strong className="text-emerald-400">{leftClicks}</strong>
          </div>
          <div>
            🔴 {t(language, 'clickRightCount')} <strong className="text-rose-400">{rightClicks}</strong>
          </div>
        </div>
      )}
    </div>
  );
};
