import React from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import {
  MousePointer,
  Monitor,
  Smartphone,
  Palette,
  Target,
  Activity,
  Settings,
  HelpCircle,
  Globe,
  Volume2,
  VolumeX,
  ShieldCheck,
  Download,
} from 'lucide-react';

interface HeaderProps {
  language: Language;
  onLanguageToggle: () => void;
  activeTab: 'desktop' | 'mobileHome' | 'browser' | 'paint' | 'game' | 'logs';
  onTabChange: (tab: 'desktop' | 'mobileHome' | 'browser' | 'paint' | 'game' | 'logs') => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onOpenAccessibility: () => void;
  onOpenDownloadApp: () => void;
  leftClickCount: number;
  rightClickCount: number;
  soundVolume: number;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageToggle,
  activeTab,
  onTabChange,
  onOpenSettings,
  onOpenHelp,
  onOpenAccessibility,
  onOpenDownloadApp,
  leftClickCount,
  rightClickCount,
  soundVolume,
  onToggleMute,
}) => {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 text-slate-100 p-2.5 flex flex-col gap-2 select-none">
      {/* Top Title & Utilities */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-md text-white">
            <MousePointer size={18} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wide text-slate-100 flex items-center gap-1.5">
              {t(language, 'appTitle')}
            </h1>
            <p className="text-[10px] text-slate-400 hidden sm:block">{t(language, 'subTitle')}</p>
          </div>
        </div>

        {/* Counter badges & Controls */}
        <div className="flex items-center gap-2 text-xs">
          {/* Clicks counter */}
          <div className="hidden xs:flex items-center gap-2 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/60 font-mono text-[11px]">
            <span className="text-emerald-400 font-bold">L:{leftClickCount}</span>
            <span className="text-slate-600">|</span>
            <span className="text-rose-400 font-bold">R:{rightClickCount}</span>
          </div>

          {/* Mute button */}
          <button
            onClick={onToggleMute}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Mute/Unmute"
          >
            {soundVolume > 0 ? <Volume2 size={16} className="text-cyan-400" /> : <VolumeX size={16} className="text-slate-500" />}
          </button>

          {/* Language toggle */}
          <button
            onClick={onLanguageToggle}
            className="flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 text-xs font-bold border border-slate-700 transition-colors"
          >
            <Globe size={13} className="text-cyan-400" />
            <span>{language === 'fa' ? 'FA / فارسی' : 'EN'}</span>
          </button>

          {/* Accessibility Service Modal button */}
          <button
            onClick={onOpenAccessibility}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors font-bold text-[11px]"
            title="سرویس دسترسی‌پذیری اندروید"
          >
            <ShieldCheck size={14} className="text-amber-400" />
            <span className="hidden md:inline">دسترسی‌پذیری</span>
          </button>

          {/* Download Mobile App (PWA & APK) button */}
          <button
            onClick={onOpenDownloadApp}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-slate-950 font-black transition-all shadow-md text-xs active:scale-95 animate-pulse"
            title="دانلود و نصب اپلیکیشن موبایل (PWA & APK)"
          >
            <Download size={14} className="text-slate-950" />
            <span>نصب اپلیکیشن</span>
          </button>

          {/* Help modal */}
          <button
            onClick={onOpenHelp}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Help"
          >
            <HelpCircle size={16} />
          </button>

          {/* Settings modal */}
          <button
            onClick={onOpenSettings}
            className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors"
            title="Settings"
          >
            <Settings size={16} />
          </button>
        </div>
      </div>

      {/* Screen Mode Tabs */}
      <nav className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
        <button
          onClick={() => onTabChange('desktop')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'desktop'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Monitor size={14} />
          <span>{t(language, 'modeDesktop')}</span>
        </button>

        <button
          onClick={() => onTabChange('mobileHome')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'mobileHome'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone size={14} />
          <span>{t(language, 'modeMobileHome')}</span>
        </button>

        <button
          onClick={() => onTabChange('browser')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'browser'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Globe size={14} />
          <span>{t(language, 'modeBrowser')}</span>
        </button>

        <button
          onClick={() => onTabChange('paint')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'paint'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Palette size={14} />
          <span>{t(language, 'modePaint')}</span>
        </button>

        <button
          onClick={() => onTabChange('game')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'game'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Target size={14} />
          <span>{t(language, 'modeGame')}</span>
        </button>

        <button
          onClick={() => onTabChange('logs')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === 'logs'
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Activity size={14} />
          <span>{t(language, 'modeLogs')}</span>
        </button>
      </nav>
    </header>
  );
};
