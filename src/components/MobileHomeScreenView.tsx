import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import {
  Smartphone,
  Wifi,
  Battery,
  Search,
  Camera,
  Image as ImageIcon,
  MessageSquare,
  Phone,
  Settings,
  Globe,
  Youtube,
  Send,
  Sliders,
  CheckCircle2,
  X,
  Bell,
  Sun,
  Moon,
  Volume2,
  Lock,
  ArrowLeft,
  Info,
  ExternalLink,
} from 'lucide-react';

interface MobileHomeScreenViewProps {
  language: Language;
  cursorX: number; // percentage
  cursorY: number; // percentage
  isLeftPressed: boolean;
  isDragging?: boolean;
  lastClick: { type: 'left' | 'right' | 'double'; timestamp: number; x: number; y: number } | null;
  onLogEvent: (type: any, desc: string) => void;
}

export const MobileHomeScreenView: React.FC<MobileHomeScreenViewProps> = ({
  language,
  cursorX,
  cursorY,
  isLeftPressed,
  isDragging = false,
  lastClick,
  onLogEvent,
}) => {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [phoneWifi, setPhoneWifi] = useState(true);
  const [phoneBluetooth, setPhoneBluetooth] = useState(true);
  const [phoneDarkMode, setPhoneDarkMode] = useState(true);
  const [dialedNumber, setDialedNumber] = useState('0912');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [appNoticeDismissed, setAppNoticeDismissed] = useState(false);

  // Time display
  const [currentTime, setCurrentTime] = useState('14:30');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hrs}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Check clicks on app icons or interactive elements
  useEffect(() => {
    if (!lastClick || lastClick.type !== 'left') return;

    // Log click event
    onLogEvent('left_click', `کلیک موس روی صفحه هوم موبایل (X: ${cursorX.toFixed(0)}%, Y: ${cursorY.toFixed(0)}%)`);
  }, [lastClick]);

  const handleOpenApp = (appName: string, appTitleFa: string) => {
    setActiveApp(appName);
    onLogEvent('left_click', `باز کردن برنامه ${appTitleFa} با کلیک موس`);
  };

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-start p-2 sm:p-4 overflow-y-auto select-none relative font-sans">
      
      {/* Notice Banner explaining Web Sandbox vs System Overlay */}
      {!appNoticeDismissed && (
        <div className="w-full max-w-md bg-gradient-to-r from-amber-950/90 via-slate-900 to-cyan-950/90 border-2 border-amber-500/60 p-3 rounded-2xl shadow-xl mb-3 relative animate-in fade-in">
          <button
            onClick={() => setAppNoticeDismissed(true)}
            className="absolute top-2 left-2 p-1 text-slate-400 hover:text-white bg-slate-800/80 rounded-full"
          >
            <X size={14} />
          </button>
          
          <div className="flex items-start gap-2.5 pr-1">
            <Info size={20} className="text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs text-slate-200">
              <div className="font-extrabold text-amber-300 text-xs">
                راهنمای استفاده از موس روی صفحه هوم و سایر برنامه‌های گوشی
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">
                <strong>۱. شبیه‌ساز درون این وب‌سایت:</strong> شما می‌توانید روی این صفحه هوم شبیه‌سازی‌شده، تمامی برنامه‌ها، گالری، تنظیمات و مرورگر را با موس کوچک شناور تست و استفاده کنید.
              </p>
              <p className="text-[11px] leading-relaxed text-slate-300">
                <strong>۲. استفاده روی کل محیط اصلی گوشی (بیرون مرورگر):</strong> مرورگرهای وب به دلیل محدودیت‌های امنیتی سیستم‌عامل نمی‌توانند روی صفحه هوم اصلی اندروید شناور شوند. برای استفاده روی کل گوشی کافیست دسترسی <span className="text-cyan-300 font-bold">Draw Over Other Apps</span> (نمایش روی سایر برنامه‌ها) را فعال کنید.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Mobile Device Frame */}
      <div className="w-full max-w-xs sm:max-w-sm h-[580px] bg-slate-900 border-4 border-slate-700 rounded-[38px] shadow-2xl overflow-hidden flex flex-col relative ring-1 ring-cyan-500/30">
        
        {/* Status Bar */}
        <div className="w-full h-7 bg-slate-950/80 backdrop-blur px-4 flex items-center justify-between text-slate-300 text-[11px] font-bold z-20 shrink-0 border-b border-slate-800/50">
          <span>{currentTime}</span>
          {/* Camera Notch Punch hole */}
          <div className="w-3 h-3 rounded-full bg-slate-900 ring-2 ring-slate-800" />
          <div className="flex items-center gap-1.5 text-xs">
            <Wifi size={12} className={phoneWifi ? 'text-cyan-400' : 'text-slate-600'} />
            <span className="text-[9px]">5G</span>
            <Battery size={13} className="text-emerald-400" />
          </div>
        </div>

        {/* Dynamic Viewport (Home Screen or Opened App) */}
        {!activeApp ? (
          /* HOME SCREEN CONTENT */
          <div className="flex-1 bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 p-4 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient Wallpaper Glow */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Top Widget: Clock & Weather */}
            <div className="space-y-2 mt-2">
              <div className="text-center">
                <div className="text-4xl font-black text-slate-100 tracking-tight font-mono">{currentTime}</div>
                <div className="text-[11px] text-cyan-300 font-medium">چهارشنبه ۱۵ مرداد • ۲۸°C آفتابی</div>
              </div>

              {/* Google Search Widget */}
              <div className="bg-slate-800/80 backdrop-blur border border-slate-700/80 rounded-2xl p-2 px-3 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-2 text-slate-300 text-xs">
                  <span className="font-extrabold text-blue-400">G</span>
                  <span className="text-[11px] text-slate-400">جستجو با کلیک موس...</span>
                </div>
                <Search size={14} className="text-slate-400" />
              </div>
            </div>

            {/* Main App Grid (4x3) */}
            <div className="grid grid-cols-4 gap-3 my-auto py-2">
              {/* Gallery */}
              <button
                onClick={() => handleOpenApp('gallery', 'گالری تصاویر')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-amber-400">
                  <ImageIcon size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">گالری</span>
              </button>

              {/* Settings */}
              <button
                onClick={() => handleOpenApp('settings', 'تنظیمات گوشی')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-600 to-slate-800 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-slate-400">
                  <Settings size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">تنظیمات</span>
              </button>

              {/* Camera */}
              <button
                onClick={() => handleOpenApp('camera', 'دوربین')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-cyan-400">
                  <Camera size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">دوربین</span>
              </button>

              {/* Telegram */}
              <button
                onClick={() => handleOpenApp('telegram', 'تلگرام')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-sky-300">
                  <Send size={20} className="-rotate-12 translate-x-0.5" />
                </div>
                <span className="text-[10px] font-bold text-slate-200">تلگرام</span>
              </button>

              {/* Messages */}
              <button
                onClick={() => handleOpenApp('messages', 'پیامک‌ها')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-emerald-400">
                  <MessageSquare size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">پیام‌ها</span>
              </button>

              {/* Phone Dialer */}
              <button
                onClick={() => handleOpenApp('phone', 'شماره‌گیر')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-green-500 to-emerald-600 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-green-400">
                  <Phone size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">تلفن</span>
              </button>

              {/* YouTube */}
              <button
                onClick={() => handleOpenApp('youtube', 'یوتیوب')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-700 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-red-400">
                  <Youtube size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">یوتیوب</span>
              </button>

              {/* Browser */}
              <button
                onClick={() => handleOpenApp('browser', 'مرورگر')}
                className="flex flex-col items-center gap-1 group active:scale-90 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg group-hover:ring-2 ring-cyan-300">
                  <Globe size={22} />
                </div>
                <span className="text-[10px] font-bold text-slate-200">مرورگر</span>
              </button>
            </div>

            {/* Bottom App Dock */}
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/60 rounded-3xl p-2 px-4 flex items-center justify-between shadow-2xl">
              <button onClick={() => handleOpenApp('phone', 'تلفن')} className="p-2 hover:bg-slate-800 rounded-2xl">
                <Phone size={20} className="text-emerald-400" />
              </button>
              <button onClick={() => handleOpenApp('messages', 'پیام‌ها')} className="p-2 hover:bg-slate-800 rounded-2xl">
                <MessageSquare size={20} className="text-cyan-400" />
              </button>
              <button onClick={() => handleOpenApp('browser', 'مرورگر')} className="p-2 hover:bg-slate-800 rounded-2xl">
                <Globe size={20} className="text-blue-400" />
              </button>
              <button onClick={() => handleOpenApp('camera', 'دوربین')} className="p-2 hover:bg-slate-800 rounded-2xl">
                <Camera size={20} className="text-amber-400" />
              </button>
            </div>
          </div>
        ) : (
          /* OPENED APP SIMULATION SCREEN */
          <div className="flex-1 bg-slate-900 flex flex-col text-slate-100 overflow-hidden">
            {/* Top Bar inside App */}
            <div className="bg-slate-800 px-3 py-2 border-b border-slate-700 flex items-center justify-between">
              <button
                onClick={() => setActiveApp(null)}
                className="flex items-center gap-1 text-cyan-300 hover:text-cyan-200 font-bold text-xs"
              >
                <ArrowLeft size={16} />
                <span>بازگشت به صفحه هوم</span>
              </button>
              <span className="text-xs font-bold capitalize text-slate-300">{activeApp}</span>
            </div>

            {/* App View Content */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
              {/* GALLERY APP */}
              {activeApp === 'gallery' && (
                <div className="space-y-3">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <ImageIcon size={16} />
                    <span>آلبوم تصاویر و عکس‌ها</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {['🏔️ کوهستان', '🌅 غروب آفتاب', '🏎️ ماشین اسپرت', '📱 تکنولوژی'].map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelectedPhoto(item)}
                        className="h-24 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer p-2 text-center"
                      >
                        <span className="text-2xl">{item.split(' ')[0]}</span>
                        <span className="text-[10px] text-slate-300 mt-1">{item.split(' ')[1]}</span>
                      </div>
                    ))}
                  </div>
                  {selectedPhoto && (
                    <div className="p-3 bg-slate-800 rounded-xl border border-cyan-500/50 text-center animate-in fade-in">
                      <div className="text-cyan-300 font-bold mb-1">تصویر «{selectedPhoto}» با کلیک موس باز شد</div>
                      <button onClick={() => setSelectedPhoto(null)} className="px-2 py-1 bg-slate-700 text-xs rounded-lg">
                        بستن عکس
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SETTINGS APP */}
              {activeApp === 'settings' && (
                <div className="space-y-3">
                  <div className="font-bold text-slate-200 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Settings size={16} className="text-cyan-400" />
                    <span>تنظیمات سیستم‌عامل موبایل</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2.5 bg-slate-800 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Wifi size={16} className="text-cyan-400" />
                        <span>وای‌فای (Wi-Fi)</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={phoneWifi}
                        onChange={(e) => setPhoneWifi(e.target.checked)}
                        className="w-4 h-4 accent-cyan-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-slate-800 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Sliders size={16} className="text-purple-400" />
                        <span>بلوتوث (Bluetooth)</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={phoneBluetooth}
                        onChange={(e) => setPhoneBluetooth(e.target.checked)}
                        className="w-4 h-4 accent-purple-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-slate-800 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Moon size={16} className="text-amber-400" />
                        <span>حالت تاریک (Dark Mode)</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={phoneDarkMode}
                        onChange={(e) => setPhoneDarkMode(e.target.checked)}
                        className="w-4 h-4 accent-amber-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PHONE DIALER APP */}
              {activeApp === 'phone' && (
                <div className="space-y-3 text-center">
                  <div className="text-lg font-mono font-bold text-emerald-300 bg-slate-950 p-2 rounded-xl border border-slate-800">
                    {dialedNumber}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((num) => (
                      <button
                        key={num}
                        onClick={() => setDialedNumber((prev) => prev + num)}
                        className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm rounded-xl active:scale-95 transition-transform"
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setDialedNumber('0912')}
                    className="w-full py-2 bg-rose-500/20 text-rose-300 font-bold rounded-xl text-xs"
                  >
                    پاک کردن شماره
                  </button>
                </div>
              )}

              {/* OTHER APPS (TELEGRAM, CAMERA, MESSAGES, ETC) */}
              {activeApp !== 'gallery' && activeApp !== 'settings' && activeApp !== 'phone' && (
                <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 text-center space-y-2 my-auto">
                  <div className="text-3xl">📱</div>
                  <div className="font-bold text-cyan-200">برنامه {activeApp} با موفقیت باز شد</div>
                  <p className="text-[11px] text-slate-400">
                    می‌توانید با استفاده از موس کوچک و شناور گوشه صفحه، تمام بخش‌ها و دکمه‌های این برنامه را لمس و کنترل کنید.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar (Home, Back, Recent Apps) */}
        <div className="w-full h-8 bg-slate-950 px-8 flex items-center justify-between text-slate-400 z-20 shrink-0 border-t border-slate-800">
          <button onClick={() => setActiveApp(null)} className="hover:text-cyan-300 text-xs">
            |||
          </button>
          <button
            onClick={() => setActiveApp(null)}
            className="w-12 h-1 bg-slate-500 hover:bg-cyan-400 rounded-full"
          />
          <button onClick={() => setActiveApp(null)} className="hover:text-cyan-300 text-xs">
            ◀
          </button>
        </div>
      </div>
    </div>
  );
};
