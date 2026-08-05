import React from 'react';
import { Language } from '../types';
import { t } from '../lib/translations';
import { X, HelpCircle, Touchpad, MousePointer, Hand, Sparkles } from 'lucide-react';

interface HelpModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ language, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150 select-none">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-slate-800/90 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <HelpCircle size={20} className="text-cyan-400" />
            <h2 className="text-base font-extrabold text-slate-100">{t(language, 'helpTitle')}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto space-y-3 text-xs leading-relaxed text-slate-300">
          <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-2xl border border-slate-700/50">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl font-bold">1</div>
            <div>
              <strong className="text-emerald-400 block mb-0.5">{t(language, 'leftClick')} (Left Click)</strong>
              <span>{t(language, 'gesture1')}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">همچنین می‌توانید دکمه سبز رنگ «کلیک چپ» پایین صفحه را بفشارید.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-2xl border border-slate-700/50">
            <div className="p-2 bg-rose-500/20 text-rose-400 rounded-xl font-bold">2</div>
            <div>
              <strong className="text-rose-400 block mb-0.5">{t(language, 'rightClick')} (Right Click)</strong>
              <span>{t(language, 'gesture2')}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">یا از دکمه قرمز رنگ «کلیک راست» پایین صفحه استفاده کنید تا منوی منوال باز شود.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-2xl border border-slate-700/50">
            <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-xl font-bold">3</div>
            <div>
              <strong className="text-cyan-400 block mb-0.5">دو کلیک سریع (Double Click)</strong>
              <span>{t(language, 'gesture3')}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">برای باز کردن برنامه‌ها و پوشه‌های دسکتاپ مجازی استفاده می‌شود.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-2xl border border-slate-700/50">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl font-bold">4</div>
            <div>
              <strong className="text-amber-400 block mb-0.5">کشیدن و رها کردن (Drag & Drop)</strong>
              <span>{t(language, 'gesture4')}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">آیکون‌های روی صفحه را جابجا کنید یا روی بوم خطوط نقاشی رسم کنید.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-2xl border border-slate-700/50">
            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-xl font-bold">5</div>
            <div>
              <strong className="text-purple-400 block mb-0.5">اسکرول و ژیروسکوپ</strong>
              <span>{t(language, 'gesture5')}</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">با تغییر حالت به حسگر (Gyro)، حرکت گوشی در هوا فلش موس را حرکت می‌دهد!</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-950/40 rounded-2xl border border-cyan-500/40">
            <div className="p-2 bg-cyan-500/20 text-cyan-300 rounded-xl font-bold">6</div>
            <div>
              <strong className="text-cyan-300 block mb-0.5">موس کوچک شناور در گوشه صفحه</strong>
              <span>ویجت شناور «موس کوچک» را لمس کنید و بکشید تا به هر گوشه از صفحه منتقل شود. با لمس کوتاه روی آن، تاچ‌پد فشرده، کلیک چپ/راست، دکمه ۲x کلیک و اسکرول بالا/پایین برای مرور راحت‌تر وب‌سایت‌ها باز می‌شود.</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-800/90 border-t border-slate-700 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl transition-all shadow-md"
          >
            {t(language, 'close')}
          </button>
        </div>
      </div>
    </div>
  );
};
