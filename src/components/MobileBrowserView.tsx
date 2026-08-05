import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import {
  Globe,
  Search,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Bookmark,
  ExternalLink,
  ShieldCheck,
  MousePointer,
  Check,
} from 'lucide-react';

interface MobileBrowserViewProps {
  language: Language;
  cursorX: number; // %
  cursorY: number; // %
  isLeftPressed: boolean;
  lastClick: { type: 'left' | 'right' | 'double'; timestamp: number; x: number; y: number } | null;
  onLogEvent: (type: any, desc: string) => void;
}

export const MobileBrowserView: React.FC<MobileBrowserViewProps> = ({
  language,
  cursorX,
  cursorY,
  isLeftPressed,
  lastClick,
  onLogEvent,
}) => {
  const [url, setUrl] = useState('https://movimax.site');
  const [searchInput, setSearchInput] = useState('مویماکس - فیلم و سریال');
  const [activeSite, setActiveSite] = useState<'movimax' | 'google' | 'news' | 'wiki' | 'store'>('movimax');
  const [clickedLink, setClickedLink] = useState<string | null>(null);
  const [moviePlaying, setMoviePlaying] = useState<string | null>(null);

  // Quick Bookmarks
  const bookmarks = [
    { id: 'movimax', name: '🎬 مویماکس (Movimax)', icon: '🎥', url: 'https://movimax.site' },
    { id: 'google', name: 'Google', icon: '🔍', url: 'https://google.com' },
    { id: 'news', name: 'اخبار موبایل', icon: '📰', url: 'https://news.mobile.ir' },
    { id: 'wiki', name: 'دانشنامه', icon: '📚', url: 'https://wikipedia.org' },
    { id: 'store', name: 'فروشگاه برنامه', icon: '📱', url: 'https://appstore.com' },
  ];

  // Handle hit detection with web elements when cursor clicks
  useEffect(() => {
    if (!lastClick || lastClick.type !== 'left') return;

    // Check hit test for search button or web items
    if (cursorY > 15 && cursorY < 25 && cursorX > 60 && cursorX < 90) {
      handleSearch();
      onLogEvent('left_click', 'جستجو در مرورگر با کلیک موس');
    }
  }, [lastClick]);

  const handleSearch = () => {
    const term = searchInput.toLowerCase();
    if (term.includes('مویماکس') || term.includes('movimax') || term.includes('فیلم') || term.includes('سریال')) {
      setActiveSite('movimax');
      setUrl('https://movimax.site');
    } else if (term.includes('خبر') || term.includes('news')) {
      setActiveSite('news');
      setUrl('https://news.mobile.ir');
    } else if (term.includes('ویکی') || term.includes('wiki')) {
      setActiveSite('wiki');
      setUrl('https://wikipedia.org');
    } else if (term.includes('برنامه') || term.includes('store')) {
      setActiveSite('store');
      setUrl('https://appstore.com');
    } else {
      setActiveSite('google');
      setUrl(`https://google.com/search?q=${encodeURIComponent(searchInput)}`);
    }
  };

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col overflow-hidden select-none relative font-sans">
      {/* Mobile Browser Address & Navigation Bar */}
      <div className="w-full bg-slate-900 border-b border-slate-800 p-2 space-y-2">
        {/* Top URL input */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveSite('google')}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
          >
            <ArrowLeft size={14} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800">
            <RotateCw size={14} />
          </button>

          <div className="flex-1 flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
            <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-transparent text-slate-200 outline-none font-mono text-[11px]"
            />
          </div>
        </div>

        {/* Search input field + Bookmarks */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-xl border border-slate-700">
            <Search size={14} className="text-cyan-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="جستجو در وب یا وارد کردن آدرس..."
              className="w-full bg-transparent text-slate-100 text-xs outline-none"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow transition-colors"
          >
            جستجو
          </button>
        </div>

        {/* Bookmarks bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px]">
          {bookmarks.map((bm) => (
            <button
              key={bm.id}
              onClick={() => {
                setActiveSite(bm.id as any);
                setUrl(bm.url);
              }}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg border whitespace-nowrap transition-colors ${
                activeSite === bm.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>{bm.icon}</span>
              <span>{bm.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Browser Viewport Canvas Content */}
      <div className="flex-1 bg-slate-900 p-4 overflow-y-auto space-y-4 text-slate-200 text-xs relative">
        {/* Helper Banner explaining how to use floating mouse in mobile browser */}
        <div className="p-3 bg-gradient-to-r from-rose-950 via-slate-900 to-cyan-950 border border-rose-500/50 rounded-2xl flex items-start gap-2.5 shadow-lg">
          <MousePointer size={20} className="text-rose-400 shrink-0 mt-0.5 animate-bounce" />
          <div className="space-y-1 text-slate-200">
            <div className="font-extrabold text-rose-300 text-xs">
              نحوه استفاده از موس روی سایت مویماکس (Movimax) و وب‌سایت‌ها
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              <strong>۱. تماشای مویماکس درون همین تب:</strong> روی دکمه <span className="text-rose-400 font-bold">🎬 مویماکس</span> بالا کلیک کنید تا سایت و پوستر فیلم‌ها باز شود. با کشیدن ویجت موس کوچک گوشه صفحه روی دکمه‌های «تماشا با موس» کلیک کنید!
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              <strong>۲. دلیل عدم نمایش موس در برنامه گوگل کروم خارج از این سایت:</strong> صفحات وب مرورگر به دلیل قوانین امنیتی گوشی اجازه ندارند روی سایر اپلیکیشن‌های اندروید (مثل Chrome اصلی) شناور شوند. برای استفاده روی تمام گوشی، باید اپلیکیشن APK اندرویدی با دسترسی <i>Draw Over Other Apps</i> نصب کنید.
            </p>
          </div>
        </div>

        {/* Simulated Site: MOVIMAX (مویماکس) */}
        {activeSite === 'movimax' && (
          <div className="space-y-4">
            {/* Movimax Brand Header */}
            <div className="p-3 bg-gradient-to-r from-red-950 via-slate-900 to-rose-950 rounded-2xl border border-rose-500/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎬</span>
                <div>
                  <div className="font-extrabold text-rose-300 text-sm tracking-wide">MOVIMAX • مویماکس</div>
                  <div className="text-[10px] text-slate-300">مرجع دانلود و تماشای آنلاین فیلم و سریال</div>
                </div>
              </div>
              <span className="text-[10px] bg-rose-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                نسخه وب
              </span>
            </div>

            {/* Video Player Modal/Section if Movie Selected */}
            {moviePlaying ? (
              <div className="p-3 bg-slate-950 rounded-2xl border-2 border-rose-500 shadow-2xl space-y-2 animate-in fade-in">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-bold text-rose-300 text-xs">در حال پخش: {moviePlaying}</span>
                  <button
                    onClick={() => setMoviePlaying(null)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-lg"
                  >
                    بستن پلیر ✕
                  </button>
                </div>
                {/* Player screen */}
                <div className="w-full h-36 bg-slate-900 rounded-xl border border-slate-800 flex flex-col items-center justify-center relative group">
                  <div className="w-12 h-12 rounded-full bg-rose-500 text-slate-950 flex items-center justify-center text-xl font-bold shadow-lg shadow-rose-500/50 cursor-pointer hover:scale-110 transition-transform">
                    ▶
                  </div>
                  <span className="text-[10px] text-slate-400 mt-2">کلیک با موس کوچک برای توقف / پخش فیلم</span>
                </div>
              </div>
            ) : null}

            {/* Featured Movies Catalog */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-200 flex items-center justify-between">
                <span>🔥 محبوب‌ترین فیلم‌ها و سریال‌های مویماکس</span>
                <span className="text-[10px] text-rose-400">به‌روزرسانی امروز</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { title: 'فیلم جوکر ۲ (Joker 2)', year: '۲۰۲۵', rating: '8.4', genre: 'درام / جنایی', color: 'from-amber-600 to-rose-700' },
                  { title: 'سریال زخم کاری ۳', year: '۱۴۰۴', rating: '8.9', genre: 'سریال ایرانی', color: 'from-blue-600 to-cyan-700' },
                  { title: 'فیلم تل‌ماسه ۲ (Dune 2)', year: '۲۰۲۴', rating: '8.8', genre: 'علمی تخیلی', color: 'from-emerald-600 to-teal-800' },
                  { title: 'سریال پوست شیر', year: '۱۴۰۳', rating: '9.1', genre: 'پلیسی هیجانی', color: 'from-purple-600 to-indigo-800' },
                ].map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setMoviePlaying(item.title);
                      setClickedLink(`پخش ${item.title}`);
                    }}
                    className="p-2.5 bg-slate-800/90 hover:bg-slate-750 border border-slate-700 rounded-xl space-y-2 cursor-pointer active:scale-95 transition-all shadow"
                  >
                    <div className={`w-full h-20 bg-gradient-to-tr ${item.color} rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-inner`}>
                      🎬
                    </div>
                    <div>
                      <div className="font-bold text-slate-100 text-[11px] truncate">{item.title}</div>
                      <div className="flex items-center justify-between text-[9px] text-slate-400 mt-0.5">
                        <span>{item.genre}</span>
                        <span className="text-amber-300 font-bold">★ {item.rating}</span>
                      </div>
                    </div>
                    <button className="w-full py-1 bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-slate-950 font-bold rounded-lg text-[10px] text-center transition-colors">
                      تماشا با موس
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeSite === 'google' && (
          <div className="space-y-4">
            <div className="flex items-center justify-center py-4">
              <span className="text-3xl font-black tracking-widest bg-gradient-to-r from-blue-400 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                Google
              </span>
            </div>

            <div className="space-y-3">
              <div
                onClick={() => setClickedLink('موس شناور اندروید')}
                className="p-3 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700 space-y-1 cursor-pointer transition-colors"
              >
                <div className="text-[10px] text-cyan-400 font-mono">https://mobile-mouse.app</div>
                <div className="font-bold text-cyan-200 text-xs">
                  دانلود نرم‌افزار موس کوچک و شناور برای موبایل و مرورگر
                </div>
                <div className="text-[11px] text-slate-300">
                  این ابزار به شما اجازه می‌دهد یک فلش موس واقعی را در تمام مرورگرها و برنامه‌های گوشی حرکت دهید و کلیک کنید.
                </div>
              </div>

              <div
                onClick={() => setClickedLink('آموزش جابجایی موس')}
                className="p-3 bg-slate-800/80 hover:bg-slate-800 rounded-xl border border-slate-700 space-y-1 cursor-pointer transition-colors"
              >
                <div className="text-[10px] text-emerald-400 font-mono">https://help.mobile.org/mouse</div>
                <div className="font-bold text-emerald-200 text-xs">
                  چگونه موس شناور را در گوشه صفحه موبایل جابجا کنیم؟
                </div>
                <div className="text-[11px] text-slate-300">
                  راهنمای کامل کشیدن و رها کردن (Drag & Drop) موس کوچک روی صفحه گوشی بدون دنباله نورانی.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Simulated Site: NEWS SITE */}
        {activeSite === 'news' && (
          <div className="space-y-3">
            <div className="text-sm font-black text-amber-400 border-b border-slate-800 pb-2 flex items-center justify-between">
              <span>📰 پایگاه خبری فناوری موبایل</span>
              <span className="text-[10px] text-slate-400">امروز - ۱۴۰۵</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <div
                onClick={() => setClickedLink('خبر موس هوشمند')}
                className="p-3 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1 cursor-pointer"
              >
                <span className="text-[10px] text-rose-400 font-bold">داغ‌ترین خبر</span>
                <div className="font-bold text-slate-100">
                  استفاده راحت از مرورگر با موس کوچک و شناور لمسی
                </div>
                <p className="text-[11px] text-slate-400">
                  کاربران موبایل اکنون می‌توانند بدون دردسر رد نورانی اضافه، نشانه موس را در تمام بخش‌های گوشی کنترل کنند.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Simulated Site: WIKIPEDIA */}
        {activeSite === 'wiki' && (
          <div className="space-y-3">
            <div className="text-sm font-black text-cyan-400 border-b border-slate-800 pb-2">
              📚 دانشنامه آزاد: Mouse Pointer Overlay
            </div>
            <p className="text-[11px] leading-relaxed text-slate-300">
              نشانه موس (Computer Mouse Pointer) در دستگاه‌های لمسی و مرورگرهای موبایل به عنوان ابزار کمک‌پذیری (Assistive Touch) برای اسکرول، انتخاب متن و کلیک دقیق روی دکمه‌های کوچک استفاده می‌شود.
            </p>
          </div>
        )}

        {/* Simulated Site: APP STORE */}
        {activeSite === 'store' && (
          <div className="space-y-3">
            <div className="text-sm font-black text-emerald-400 border-b border-slate-800 pb-2">
              📱 فروشگاه برنامه‌های موبایل
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-extrabold text-lg">
                  🖱️
                </div>
                <div>
                  <div className="font-bold text-slate-100">ویجت موس شناور موبایل</div>
                  <div className="text-[10px] text-slate-400">نسخه ۲.۵ - کاملا رایگان</div>
                </div>
              </div>
              <button
                onClick={() => setClickedLink('برنامه موس نصب شد')}
                className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs"
              >
                نصب برنامه
              </button>
            </div>
          </div>
        )}

        {/* Feedback Alert when clicking links */}
        {clickedLink && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-400 rounded-xl flex items-center justify-between text-emerald-200 text-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <Check size={16} className="text-emerald-400" />
              <span>لینک «{clickedLink}» با کلیک موس باز شد!</span>
            </div>
            <button onClick={() => setClickedLink(null)} className="text-slate-400 hover:text-white">
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
