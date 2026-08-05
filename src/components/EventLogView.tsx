import React from 'react';
import { MouseEventLog, Language } from '../types';
import { t } from '../lib/translations';
import { Activity, MousePointer, MousePointerClick, RefreshCw } from 'lucide-react';

interface EventLogViewProps {
  language: Language;
  logs: MouseEventLog[];
  onClearLogs: () => void;
  cursorX: number;
  cursorY: number;
}

export const EventLogView: React.FC<EventLogViewProps> = ({
  language,
  logs,
  onClearLogs,
  cursorX,
  cursorY,
}) => {
  return (
    <div className="w-full h-full flex flex-col bg-slate-900 text-slate-100 p-3 select-none overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-cyan-400 animate-pulse" />
          <span className="font-bold text-slate-200">{t(language, 'modeLogs')}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50">
            X: {cursorX.toFixed(1)}% | Y: {cursorY.toFixed(1)}%
          </span>
          <button
            onClick={onClearLogs}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Clear logs"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Log list */}
      <div className="flex-1 overflow-y-auto my-2 space-y-1.5 pr-1 text-xs">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
            <MousePointer size={32} />
            <span>هیچ رویدادی ثبت نشده است (کلیک چپ یا راست کنید)</span>
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/50"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    log.type === 'left_click'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : log.type === 'right_click'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : log.type === 'double_click'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {log.type === 'left_click'
                    ? t(language, 'leftClick')
                    : log.type === 'right_click'
                    ? t(language, 'rightClick')
                    : log.type === 'double_click'
                    ? '2x Click'
                    : log.type}
                </span>
                <span className="text-slate-300 font-medium">{log.description}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{log.timestamp}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
