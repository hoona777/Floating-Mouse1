import React, { useState } from 'react';
import { Language } from '../types';
import {
  X,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Layers,
  Code,
  Download,
  Copy,
  Check,
  Lock,
  ExternalLink,
} from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [step1Enabled, setStep1Enabled] = useState(false);
  const [step2Enabled, setStep2Enabled] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const androidManifestCode = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <!-- مجوز نمایش موس روی تمام برنامه‌ها -->
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />

    <application ...>
        <!-- سرویس دسترسی‌پذیری برای کلیک اتوماتیک و کنترل هوایی -->
        <service
            android:name=".FloatingMouseAccessibilityService"
            android:permission="android.permission.BIND_ACCESSIBILITY_SERVICE"
            android:exported="true">
            <intent-filter>
                <action android:name="android.accessibilityservice.AccessibilityService" />
            </intent-filter>
            <meta-data
                android:name="android.accessibilityservice"
                android:resource="@xml/accessibility_service_config" />
        </service>
    </application>
</manifest>`;

  const copyCode = () => {
    navigator.clipboard.writeText(androidManifestCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[10000] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in select-none">
      <div className="bg-slate-900 border-2 border-cyan-500/50 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-xl">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-cyan-200">
                سرویس دسترسی‌پذیری اندروید (Accessibility Service)
              </h2>
              <p className="text-[10px] text-slate-400">
                راهنمای جامع استفاده از موس روی کل محیط سیستم‌عامل گوشی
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

        {/* Content Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs text-slate-200">
          
          {/* Main Notice Box */}
          <div className="p-3 bg-amber-950/40 border border-amber-500/50 rounded-2xl flex items-start gap-3">
            <AlertTriangle size={20} className="text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-extrabold text-amber-300 text-xs">
                چرا مرورگرها نمی‌توانند روی صفحه اصلی گوشی موس قرار دهند؟
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                طبق قوانین امنیتی سیستم‌عامل اندروید، هیچ وب‌سایتی داخل مرورگر (Google Chrome یا Edge) اجازه ندارد کد جاوا اسکریپت را خارج از تب مرورگر روی صفحه هوم اصلی یا سایر اپلیکیشن‌های اندروید شناور کند.
              </p>
              <p className="text-[11px] text-cyan-300 font-bold mt-1">
                راه حل: فعال‌سازی سرویس Accessibility Service و Overlay Permission
              </p>
            </div>
          </div>

          {/* Interactive Steps Simulator */}
          <div className="space-y-3 bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
            <div className="font-bold text-cyan-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Smartphone size={16} />
              <span>مراحل فعال‌سازی روی گوشی واقعی شما:</span>
            </div>

            {/* Step 1 */}
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold flex items-center justify-center">
                    ۱
                  </span>
                  <span className="font-bold text-slate-100">دسترسی پنجره شناور (Draw Over Apps)</span>
                </div>
                <button
                  onClick={() => setStep1Enabled(!step1Enabled)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    step1Enabled
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {step1Enabled ? '✓ فعال شد (تست)' : 'فعال‌سازی آزمایشی'}
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                به مسیر: <span className="text-slate-200 font-mono">Settings &gt; Apps &gt; Special App Access &gt; Display over other apps</span> بروید و کلید را روشن کنید.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold flex items-center justify-center">
                    ۲
                  </span>
                  <span className="font-bold text-slate-100">سرویس دسترسی‌پذیری (Accessibility Service)</span>
                </div>
                <button
                  onClick={() => setStep2Enabled(!step2Enabled)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    step2Enabled
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {step2Enabled ? '✓ فعال شد (تست)' : 'فعال‌سازی آزمایشی'}
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                به مسیر: <span className="text-slate-200 font-mono">Settings &gt; Accessibility &gt; Installed Services</span> رفته و نام برنامه موس را روی حالت On قرار دهید.
              </p>
            </div>

            {/* Status Summary */}
            {step1Enabled && step2Enabled && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/50 rounded-xl text-emerald-300 text-center font-bold animate-in fade-in flex items-center justify-center gap-2">
                <CheckCircle2 size={18} />
                <span>تمام دسترسی‌ها برای کنترل سیستم‌عامل فعال می‌باشند!</span>
              </div>
            )}
          </div>

          {/* Android Native Code Export Section */}
          <div className="space-y-2 bg-slate-950 p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between">
              <div className="font-bold text-purple-300 flex items-center gap-1.5">
                <Code size={16} />
                <span>سورس کد AndroidManifest.xml جهت ساخت APK:</span>
              </div>
              <button
                onClick={copyCode}
                className="flex items-center gap-1 text-[10px] bg-purple-950 hover:bg-purple-900 text-purple-300 border border-purple-500/40 px-2 py-1 rounded-lg transition-colors"
              >
                {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedCode ? 'کپی شد' : 'کپی کد'}</span>
              </button>
            </div>
            <pre className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 font-mono text-[10px] text-cyan-300 overflow-x-auto dir-ltr">
              {androidManifestCode}
            </pre>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 p-3 border-t border-slate-800 flex items-center justify-between">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <ShieldCheck size={14} className="text-cyan-400" />
            <span>تست و شبیه‌سازی دسترسی‌های اندروید</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-extrabold rounded-xl text-xs transition-colors shadow-lg"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
};
