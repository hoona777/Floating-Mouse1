import React, { useState, useEffect, useCallback } from 'react';
import {
  Language,
  ControlMode,
  Settings,
  MouseEventLog,
} from './types';
import { t } from './lib/translations';
import { mouseAudio } from './lib/audio';
import { Header } from './components/Header';
import { Cursor } from './components/Cursor';
import { DesktopView } from './components/DesktopView';
import { PaintCanvas } from './components/PaintCanvas';
import { ClickTestGame } from './components/ClickTestGame';
import { EventLogView } from './components/EventLogView';
import { TrackpadControl } from './components/TrackpadControl';
import { SettingsModal } from './components/SettingsModal';
import { HelpModal } from './components/HelpModal';
import { AccessibilityModal } from './components/AccessibilityModal';
import { DownloadAppModal } from './components/DownloadAppModal';
import { FloatingMiniMouse } from './components/FloatingMiniMouse';
import { MobileBrowserView } from './components/MobileBrowserView';
import { MobileHomeScreenView } from './components/MobileHomeScreenView';

export default function App() {
  // Primary App state
  const [language, setLanguage] = useState<Language>('fa');
  const [activeTab, setActiveTab] = useState<'desktop' | 'mobileHome' | 'paint' | 'game' | 'logs' | 'browser'>('desktop');
  const [controlMode, setControlMode] = useState<ControlMode>('trackpad');

  // Virtual Cursor Coordinates (%)
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isLeftPressed, setIsLeftPressed] = useState(false);
  const [isRightPressed, setIsRightPressed] = useState(false);
  const [isMiddlePressed, setIsMiddlePressed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Click counters
  const [leftClickCount, setLeftClickCount] = useState(0);
  const [rightClickCount, setRightClickCount] = useState(0);

  // Click animation state
  const [clickAnimation, setClickAnimation] = useState<{
    x: number;
    y: number;
    type: 'left' | 'right' | 'double';
    id: number;
  } | null>(null);

  const [lastClickEvent, setLastClickEvent] = useState<{
    type: 'left' | 'right' | 'double';
    timestamp: number;
    x: number;
    y: number;
  } | null>(null);

  // Logs state
  const [logs, setLogs] = useState<MouseEventLog[]>([]);

  // Modals state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);

  // Settings State
  const [settings, setSettings] = useState<Settings>({
    language: 'fa',
    controlMode: 'trackpad',
    sensitivity: 1.4,
    cursorSize: 'medium',
    cursorSkin: 'standard',
    soundType: 'mechanical',
    soundVolume: 0.8,
    vibrationEnabled: true,
    vibrationIntensity: 35,
    trailEnabled: false,
    trailColor: '#06b6d4',
    invertScroll: false,
    gyroSensitivity: 1.5,
    autoHideControlsInFullscreen: false,
    showClickAnimations: true,
  });

  // Log Event helper
  const addLog = useCallback((type: MouseEventLog['type'], description: string) => {
    const newLog: MouseEventLog = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString('fa-IR'),
      type,
      x: cursorPos.x,
      y: cursorPos.y,
      description,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  }, [cursorPos]);

  // Cursor displacement
  const handleMoveCursorDelta = useCallback((dx: number, dy: number) => {
    setCursorPos((prev) => {
      const newX = Math.max(2, Math.min(98, prev.x + dx));
      const newY = Math.max(2, Math.min(98, prev.y + dy));
      return { x: newX, y: newY };
    });
  }, []);

  // Set direct position
  const handleSetCursorPosition = useCallback((x: number, y: number) => {
    setCursorPos({ x, y });
  }, []);

  // Left Click action handler
  const handleLeftClick = useCallback(() => {
    setIsLeftPressed(true);
    setLeftClickCount((prev) => prev + 1);

    // Audio
    mouseAudio.playLeftClick(settings.soundType, settings.soundVolume);

    // Visual ripple
    if (settings.showClickAnimations) {
      setClickAnimation({ x: cursorPos.x, y: cursorPos.y, type: 'left', id: Date.now() });
    }

    setLastClickEvent({ type: 'left', timestamp: Date.now(), x: cursorPos.x, y: cursorPos.y });
    addLog('left_click', `کلیک چپ در X:${cursorPos.x.toFixed(0)}% Y:${cursorPos.y.toFixed(0)}%`);

    setTimeout(() => {
      setIsLeftPressed(false);
    }, 150);
  }, [settings, cursorPos, addLog]);

  // Right Click action handler
  const handleRightClick = useCallback(() => {
    setIsRightPressed(true);
    setRightClickCount((prev) => prev + 1);

    // Audio
    mouseAudio.playRightClick(settings.soundType, settings.soundVolume);

    // Visual ripple
    if (settings.showClickAnimations) {
      setClickAnimation({ x: cursorPos.x, y: cursorPos.y, type: 'right', id: Date.now() });
    }

    setLastClickEvent({ type: 'right', timestamp: Date.now(), x: cursorPos.x, y: cursorPos.y });
    addLog('right_click', `کلیک راست در X:${cursorPos.x.toFixed(0)}% Y:${cursorPos.y.toFixed(0)}%`);

    setTimeout(() => {
      setIsRightPressed(false);
    }, 150);
  }, [settings, cursorPos, addLog]);

  // Double Click action handler
  const handleDoubleClick = useCallback(() => {
    setLeftClickCount((prev) => prev + 2);

    mouseAudio.playDoubleClick(settings.soundType, settings.soundVolume);

    if (settings.showClickAnimations) {
      setClickAnimation({ x: cursorPos.x, y: cursorPos.y, type: 'double', id: Date.now() });
    }

    setLastClickEvent({ type: 'double', timestamp: Date.now(), x: cursorPos.x, y: cursorPos.y });
    addLog('double_click', `دو کلیک چپ در X:${cursorPos.x.toFixed(0)}% Y:${cursorPos.y.toFixed(0)}%`);
  }, [settings, cursorPos, addLog]);

  // Middle Click action handler
  const handleMiddleClick = useCallback(() => {
    setIsMiddlePressed(true);
    mouseAudio.playLeftClick(settings.soundType, settings.soundVolume * 0.7);
    addLog('middle_click', `کلیک وسط در X:${cursorPos.x.toFixed(0)}% Y:${cursorPos.y.toFixed(0)}%`);
    setTimeout(() => setIsMiddlePressed(false), 150);
  }, [settings, cursorPos, addLog]);

  // Scroll action handler
  const handleScroll = useCallback(
    (direction: 'up' | 'down') => {
      const realDir = settings.invertScroll ? (direction === 'up' ? 'down' : 'up') : direction;
      mouseAudio.playScrollTick(settings.soundVolume);
      addLog('scroll', `اسکرول به ${realDir === 'up' ? 'بالا' : 'پایین'}`);

      // Nudge Y slightly
      setCursorPos((prev) => ({
        ...prev,
        y: Math.max(2, Math.min(98, prev.y + (realDir === 'up' ? -2 : 2))),
      }));
    },
    [settings, addLog]
  );

  // Toggle Mute
  const handleToggleMute = () => {
    setSettings((prev) => ({
      ...prev,
      soundVolume: prev.soundVolume > 0 ? 0 : 0.8,
    }));
  };

  // Toggle Language
  const handleLanguageToggle = () => {
    const nextLang = language === 'fa' ? 'en' : 'fa';
    setLanguage(nextLang);
    setSettings((prev) => ({ ...prev, language: nextLang }));
  };

  // Update Settings
  const handleUpdateSettings = (newSt: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...newSt }));
  };

  // Reset Settings
  const handleResetSettings = () => {
    setSettings({
      language,
      controlMode: 'trackpad',
      sensitivity: 1.4,
      cursorSize: 'medium',
      cursorSkin: 'standard',
      soundType: 'mechanical',
      soundVolume: 0.8,
      vibrationEnabled: true,
      vibrationIntensity: 35,
      trailEnabled: false,
      trailColor: '#06b6d4',
      invertScroll: false,
      gyroSensitivity: 1.5,
      autoHideControlsInFullscreen: false,
      showClickAnimations: true,
    });
  };

  return (
    <div
      dir={language === 'fa' ? 'rtl' : 'ltr'}
      className="w-screen h-screen max-w-lg mx-auto bg-slate-950 flex flex-col overflow-hidden text-slate-100 font-sans shadow-2xl relative select-none"
    >
      {/* Top Header Bar */}
      <Header
        language={language}
        onLanguageToggle={handleLanguageToggle}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenAccessibility={() => setIsAccessibilityOpen(true)}
        onOpenDownloadApp={() => setIsDownloadOpen(true)}
        leftClickCount={leftClickCount}
        rightClickCount={rightClickCount}
        soundVolume={settings.soundVolume}
        onToggleMute={handleToggleMute}
      />

      {/* Primary Virtual Screen Canvas (Top Half / Viewport) */}
      <main className="w-full flex-1 relative bg-slate-900 border-b border-slate-800 overflow-hidden shadow-inner">
        {/* Render Active View */}
        {activeTab === 'desktop' && (
          <DesktopView
            language={language}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
            isLeftPressed={isLeftPressed}
            isRightPressed={isRightPressed}
            isDragging={isDragging}
            lastClick={lastClickEvent}
            onOpenApp={(appId) => {
              if (appId === 'paint') setActiveTab('paint');
              if (appId === 'game') setActiveTab('game');
              if (appId === 'settings') setIsSettingsOpen(true);
            }}
            onLogEvent={(type, desc) => addLog(type, desc)}
          />
        )}

        {activeTab === 'paint' && (
          <PaintCanvas
            language={language}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
            isLeftPressed={isLeftPressed}
            isDragging={isDragging}
          />
        )}

        {activeTab === 'game' && (
          <ClickTestGame
            language={language}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
            lastClick={lastClickEvent}
          />
        )}

        {activeTab === 'logs' && (
          <EventLogView
            language={language}
            logs={logs}
            onClearLogs={() => setLogs([])}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
          />
        )}

        {activeTab === 'browser' && (
          <MobileBrowserView
            language={language}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
            isLeftPressed={isLeftPressed}
            lastClick={lastClickEvent}
            onLogEvent={(type, desc) => addLog(type, desc)}
          />
        )}

        {activeTab === 'mobileHome' && (
          <MobileHomeScreenView
            language={language}
            cursorX={cursorPos.x}
            cursorY={cursorPos.y}
            isLeftPressed={isLeftPressed}
            isDragging={isDragging}
            lastClick={lastClickEvent}
            onLogEvent={(type, desc) => addLog(type, desc)}
          />
        )}

        {/* Movable Floating Corner Mini Mouse Control Widget */}
        <FloatingMiniMouse
          language={language}
          onMoveCursorDelta={handleMoveCursorDelta}
          onLeftClick={handleLeftClick}
          onRightClick={handleRightClick}
          onDoubleClick={handleDoubleClick}
          onScroll={handleScroll}
          onStartDrag={() => setIsDragging(true)}
          onEndDrag={() => setIsDragging(false)}
          sensitivity={settings.sensitivity}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        {/* Floating Mouse Cursor Overlay */}
        <Cursor
          x={cursorPos.x}
          y={cursorPos.y}
          skin={settings.cursorSkin}
          size={settings.cursorSize}
          isLeftPressed={isLeftPressed}
          isRightPressed={isRightPressed}
          isDragging={isDragging}
          trailEnabled={settings.trailEnabled}
          trailColor={settings.trailColor}
          clickAnimation={clickAnimation}
        />
      </main>

      {/* Mobile Trackpad & Mouse Controls (Bottom Half) */}
      <footer className="w-full h-[52%] max-h-[460px] min-h-[320px] bg-slate-950 flex flex-col">
        <TrackpadControl
          language={language}
          mode={controlMode}
          onModeChange={setControlMode}
          onMoveCursorDelta={handleMoveCursorDelta}
          onSetCursorPosition={handleSetCursorPosition}
          onLeftClick={handleLeftClick}
          onRightClick={handleRightClick}
          onDoubleClick={handleDoubleClick}
          onMiddleClick={handleMiddleClick}
          onScroll={handleScroll}
          onStartDrag={() => setIsDragging(true)}
          onEndDrag={() => setIsDragging(false)}
          isDragging={isDragging}
          sensitivity={settings.sensitivity}
          vibrationEnabled={settings.vibrationEnabled}
          vibrationIntensity={settings.vibrationIntensity}
        />
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        language={language}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onResetSettings={handleResetSettings}
      />

      {/* Help Modal */}
      <HelpModal
        language={language}
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      {/* Accessibility Service Modal */}
      <AccessibilityModal
        language={language}
        isOpen={isAccessibilityOpen}
        onClose={() => setIsAccessibilityOpen(false)}
      />

      {/* Download App / PWA & APK Modal */}
      <DownloadAppModal
        language={language}
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />
    </div>
  );
}
