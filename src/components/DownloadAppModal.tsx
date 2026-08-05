import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import {
  X,
  Download,
  Smartphone,
  ExternalLink,
  Sparkles,
  Copy,
  Check,
  ShieldCheck,
  Code,
  Box,
  Compass,
  Share2,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const DownloadAppModal: React.FC<DownloadAppModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [activeTab, setActiveTab] = useState<'pwa' | 'apk' | 'native'>('pwa');
  const [showDirectGuide, setShowDirectGuide] = useState(false);
  const [installSuccessNotice, setInstallSuccessNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const currentAppUrl = window.location.href;

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setInstallSuccessNotice('برنامه با موفقیت روی صفحه اصلی گوشی شما نصب شد!');
        }
        setDeferredPrompt(null);
      } catch (err) {
        setShowDirectGuide(true);
      }
    } else {
      // If inside iframe or browser hasn't fired prompt, show interactive guide
      setShowDirectGuide(true);
    }
  };

  const copyAppUrl = () => {
    try {
      navigator.clipboard.writeText(currentAppUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch (e) {
      setCopiedUrl(true);
    }
  };

  const openInNewTab = () => {
    window.open(currentAppUrl, '_blank');
  };

  const capacitorConfig = `{
  "appId": "com.floatingmouse.app",
  "appName": "موس شناور موبایل",
  "webDir": "dist",
  "bundledWebRuntime": false
}`;

  return (
    <div className="fixed inset-0 z-[10000] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in select-none">
      <div className="bg-slate-900 border-2 border-emerald-500/50 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-cyan-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Download size={22} />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-emerald-200">
                دانلود و نصب اپلیکیشن نیتیو موبایل (PWA & APK)
              </h2>
              <p className="text-[10px] text-slate-400">
                نصب مستقیم روی گوشی، دریافت فایل APK و سورس کد
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 p-1 gap-1">
          <button
            onClick={() => {
              setActiveTab('pwa');
              setShowDirectGuide(false);
            }}
            className={`flex-1 py-2 text-[11px] font-extrabold rounded-xl transition-all ${
              activeTab === 'pwa'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            📱 نصب مستقیم (PWA)
          </button>
          <button
            onClick={() => setActiveTab('apk')}
            className={`flex-1 py-2 text-[11px] font-extrabold rounded-xl transition-all ${
              activeTab === 'apk'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            📦 دانلود فایل APK
          </button>
          <button
            onClick={() => setActiveTab('native')}
            className={`flex-1 py-2 text-[11px] font-extrabold rounded-xl transition-all ${
              activeTab === 'native'
                ? 'bg-purple-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            💻 سورس Android Studio
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs text-slate-200">
          {installSuccessNotice && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/60 text-emerald-300 rounded-2xl flex items-center gap-2">
              <CheckCircle2 size={18} />
              <span>{installSuccessNotice}</span>
            </div>
          )}

          {/* TAB 1: PWA Direct Install */}
          {activeTab === 'pwa' && (
            <div className="space-y-3">
              <div className="p-4 bg-slate-800/90 border border-emerald-500/40 rounded-2xl space-y-3">
                <div className="font-extrabold text-slate-100 text-sm flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="text-emerald-400" size={18} />
                    <span>نصب فوری روی صفحه اصلی گوشی</span>
                  </div>
                  {deferredPrompt && (
                    <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full animate-pulse">
                      آماده نصب
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed">
                  با لمس دکمه زیر، اپلیکیشن به صورت کامل بدون نیاز به کافه بازار یا گوگل پلی روی صفحه اصلی اندروید / آیفون شما قرار می‌گیرد.
                </p>

                {/* Main Action Buttons */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleInstallPWA}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
                  >
                    <Download size={18} />
                    <span>
                      {isInstalled
                        ? '✓ برنامه روی گوشی شما نصب گردید'
                        : 'نصب مستقیم اپلیکیشن روی گوشی'}
                    </span>
                  </button>

                  <button
                    onClick={openInNewTab}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 font-bold rounded-xl text-[11px] flex items-center justify-center gap-2 transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>باز کردن در تب جدید مرورگر جهت فعالسازی دکمه نصب</span>
                  </button>
                </div>
              </div>

              {/* Interactive Step-by-Step Installation Manual */}
              <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="font-bold text-amber-300 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={15} />
                    <span>راهنمای تصویری نصب دستی در مرورگر موبایل:</span>
                  </div>
                  <button
                    onClick={() => setShowDirectGuide(!showDirectGuide)}
                    className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <HelpCircle size={12} />
                    <span>{showDirectGuide ? 'بستن راهنما' : 'مشاهده راهنما'}</span>
                  </button>
                </div>

                {(showDirectGuide || !deferredPrompt) && (
                  <div className="space-y-2.5 pt-1 text-[11px] text-slate-300 animate-in fade-in">
                    {/* Chrome Android */}
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                      <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                        <Compass size={14} />
                        <span>۱. مرورگر گوگل کروم (Android Chrome):</span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed">
                        منوی سه نقطه (⋮) بالای مرورگر ➔ انتخاب گزینه <strong>«افزودن به صفحه اصلی» (Add to Home screen)</strong> یا <strong>«نصب برنامه» (Install app)</strong>.
                      </p>
                    </div>

                    {/* Samsung Internet */}
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                      <div className="font-bold text-cyan-400 flex items-center gap-1.5">
                        <Smartphone size={14} />
                        <span>۲. سامسونگ اینترنت (Samsung Browser):</span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed">
                        منوی سه خط (≡) پایین صفحه ➔ انتخاب گزینه <strong>«افزودن صفحه به» ➔ «صفحه اصلی» (Home Screen)</strong>.
                      </p>
                    </div>

                    {/* iOS Safari */}
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                      <div className="font-bold text-rose-400 flex items-center gap-1.5">
                        <Share2 size={14} />
                        <span>۳. مرورگر سافاری آیفون (iOS Safari):</span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed">
                        دکمه Share (اشتراک‌گذاری ⎋) پایین مرورگر ➔ انتخاب گزینه <strong>«Add to Home Screen» (افزودن به صفحه اصلی)</strong>.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Direct APK Builders */}
          {activeTab === 'apk' && (
            <div className="space-y-3">
              <div className="p-3 bg-cyan-950/40 border border-cyan-500/40 rounded-2xl space-y-2">
                <div className="font-bold text-cyan-300 text-xs flex items-center justify-between">
                  <span>آدرس این اپلیکیشن جهت ساخت APK:</span>
                  <button
                    onClick={copyAppUrl}
                    className="flex items-center gap-1 bg-cyan-900 hover:bg-cyan-800 text-cyan-200 px-2.5 py-1 rounded-lg text-[10px] transition-colors font-bold"
                  >
                    {copiedUrl ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copiedUrl ? 'لینک کپی شد' : 'کپی لینک'}</span>
                  </button>
                </div>
                <div className="bg-slate-900 p-2 rounded-xl text-[10px] font-mono text-cyan-200 truncate dir-ltr border border-slate-800">
                  {currentAppUrl}
                </div>
              </div>

              {/* Service 1: PWABuilder */}
              <div className="p-3 bg-slate-800/90 border border-slate-700 rounded-2xl space-y-2">
                <div className="font-bold text-slate-100 flex items-center gap-2">
                  <Box className="text-cyan-400" size={16} />
                  <span>روش اول: سرویس PWABuilder (رسمی مایکروسافت)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  آدرس کپی‌شده را در این سایت وارد کنید تا خروجی مستقیم فایل .apk استاندارد به شما داده شود.
                </p>
                <a
                  href={`https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(currentAppUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <ExternalLink size={14} />
                  <span>ورود به PWABuilder و دانلود APK</span>
                </a>
              </div>

              {/* Service 2: WebIntoApp */}
              <div className="p-3 bg-slate-800/90 border border-slate-700 rounded-2xl space-y-2">
                <div className="font-bold text-slate-100 flex items-center gap-2">
                  <Box className="text-emerald-400" size={16} />
                  <span>روش دوم: تبدیل آنلاین با WebIntoApp</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  یک مبدل آنلاین دیگر برای تبدیل لحظه‌ای وب‌سایت به برنامه اندروید.
                </p>
                <a
                  href="https://www.webintoapp.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-emerald-300 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all border border-emerald-500/30"
                >
                  <ExternalLink size={14} />
                  <span>ورود به WebIntoApp (ساخت APK آنلاین)</span>
                </a>
              </div>
            </div>
          )}

          {/* TAB 3: Native Code Export */}
          {activeTab === 'native' && (
            <div className="space-y-3">
              <div className="p-3 bg-slate-950 border border-purple-500/40 rounded-2xl space-y-2">
                <div className="font-bold text-purple-300 flex items-center gap-1.5 text-xs">
                  <Code size={16} />
                  <span>دستورات تبدیل به پروژه نیتیو Android Studio با Capacitor:</span>
                </div>
                <pre className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 font-mono text-[10px] text-purple-300 overflow-x-auto dir-ltr">
{`npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "FloatingMouse" "com.floatingmouse.app"
npx cap add android
npx cap copy
npx cap open android`}
                </pre>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                <div className="font-bold text-slate-200 text-xs">
                  فایل پیکربندی capacitor.config.json:
                </div>
                <pre className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 font-mono text-[10px] text-cyan-300 overflow-x-auto dir-ltr">
                  {capacitorConfig}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 p-3 border-t border-slate-800 flex items-center justify-between">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>آماده نصب و خروجی APK برای اندروید</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition-colors"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};

