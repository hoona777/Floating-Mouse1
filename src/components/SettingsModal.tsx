import React from 'react';
import { Settings, Language, CursorSkin, CursorSize, SoundType } from '../types';
import { t } from '../lib/translations';
import {
  X,
  Sliders,
  Volume2,
  Vibrate,
  Sparkles,
  MousePointer,
  RotateCcw,
  Check,
} from 'lucide-react';

interface SettingsModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onUpdateSettings: (newSettings: Partial<Settings>) => void;
  onResetSettings: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  language,
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
}) => {
  if (!isOpen) return null;

  const skins: { id: CursorSkin; label: string }[] = [
    { id: 'standard', label: t(language, 'standard') },
    { id: 'neon', label: t(language, 'neon') },
    { id: 'crosshair', label: t(language, 'crosshair') },
    { id: 'retro', label: t(language, 'retro') },
    { id: 'gamer', label: t(language, 'gamer') },
    { id: 'laser', label: t(language, 'laser') },
    { id: 'hand', label: t(language, 'hand') },
  ];

  const sizes: { id: CursorSize; label: string }[] = [
    { id: 'small', label: t(language, 'small') },
    { id: 'medium', label: t(language, 'medium') },
    { id: 'large', label: t(language, 'large') },
    { id: 'xlarge', label: t(language, 'xlarge') },
  ];

  const soundTypes: { id: SoundType; label: string }[] = [
    { id: 'mechanical', label: t(language, 'mechanical') },
    { id: 'soft', label: t(language, 'soft') },
    { id: 'digital', label: t(language, 'digital') },
    { id: 'silent', label: t(language, 'silent') },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150 select-none">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-800/80 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Sliders size={20} className="text-cyan-400" />
            <h2 className="text-base font-extrabold text-slate-100">{t(language, 'settings')}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-4 overflow-y-auto space-y-5 text-xs">
          {/* Pointer Sensitivity Slider */}
          <div className="space-y-2 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <div className="flex items-center justify-between font-bold text-slate-200">
              <span className="flex items-center gap-1.5">
                <MousePointer size={15} className="text-cyan-400" />
                {t(language, 'sensitivity')}
              </span>
              <span className="text-cyan-400 font-mono text-sm">{settings.sensitivity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={settings.sensitivity}
              onChange={(e) => onUpdateSettings({ sensitivity: parseFloat(e.target.value) })}
              className="w-full accent-cyan-400 bg-slate-700 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Cursor Skin */}
          <div className="space-y-2 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <span className="font-bold text-slate-200 block mb-1">{t(language, 'cursorSkin')}</span>
            <div className="grid grid-cols-2 gap-2">
              {skins.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onUpdateSettings({ cursorSkin: s.id })}
                  className={`p-2 rounded-xl border text-right text-xs font-semibold flex items-center justify-between transition-all ${
                    settings.cursorSkin === s.id
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  <span>{s.label}</span>
                  {settings.cursorSkin === s.id && <Check size={14} className="text-cyan-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Cursor Size */}
          <div className="space-y-2 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <span className="font-bold text-slate-200 block mb-1">{t(language, 'cursorSize')}</span>
            <div className="grid grid-cols-4 gap-1.5">
              {sizes.map((sz) => (
                <button
                  key={sz.id}
                  onClick={() => onUpdateSettings({ cursorSize: sz.id })}
                  className={`py-2 rounded-xl border text-center font-bold transition-all ${
                    settings.cursorSize === sz.id
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sound Type & Volume */}
          <div className="space-y-3 bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <div className="flex items-center justify-between font-bold text-slate-200">
              <span className="flex items-center gap-1.5">
                <Volume2 size={15} className="text-amber-400" />
                {t(language, 'soundType')}
              </span>
              <span className="text-amber-400 font-mono">{(settings.soundVolume * 100).toFixed(0)}%</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {soundTypes.map((st) => (
                <button
                  key={st.id}
                  onClick={() => onUpdateSettings({ soundType: st.id })}
                  className={`p-2 rounded-xl border text-right text-xs font-semibold flex items-center justify-between transition-all ${
                    settings.soundType === st.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  <span>{st.label}</span>
                  {settings.soundType === st.id && <Check size={14} className="text-amber-400" />}
                </button>
              ))}
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.soundVolume}
              onChange={(e) => onUpdateSettings({ soundVolume: parseFloat(e.target.value) })}
              className="w-full accent-amber-400 bg-slate-700 h-2 rounded-lg cursor-pointer"
            />
          </div>

          {/* Haptic Vibration */}
          <div className="flex items-center justify-between bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <div className="flex items-center gap-2">
              <Vibrate size={16} className="text-rose-400" />
              <div>
                <span className="font-bold text-slate-200 block">{t(language, 'vibration')}</span>
                <span className="text-[10px] text-slate-400">لرزش هنگام لمس دکمه کلیک</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.vibrationEnabled}
              onChange={(e) => onUpdateSettings({ vibrationEnabled: e.target.checked })}
              className="w-5 h-5 accent-rose-500 rounded cursor-pointer"
            />
          </div>

          {/* Cursor Trail Toggle */}
          <div className="flex items-center justify-between bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-400" />
              <span className="font-bold text-slate-200">{t(language, 'trail')}</span>
            </div>
            <input
              type="checkbox"
              checked={settings.trailEnabled}
              onChange={(e) => onUpdateSettings({ trailEnabled: e.target.checked })}
              className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-3 bg-slate-800/80 border-t border-slate-700 flex items-center justify-between gap-2">
          <button
            onClick={onResetSettings}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-700 hover:bg-slate-650 text-slate-300 font-bold rounded-xl transition-all"
          >
            <RotateCcw size={14} />
            <span>{t(language, 'reset')}</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl shadow-lg shadow-cyan-500/20 transition-all"
          >
            {t(language, 'save')}
          </button>
        </div>
      </div>
    </div>
  );
};
