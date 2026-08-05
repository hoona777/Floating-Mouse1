import React, { useState, useEffect } from 'react';
import { DesktopItem, Language, ContextMenuState } from '../types';
import { t } from '../lib/translations';
import {
  Monitor,
  Folder,
  Palette,
  Target,
  Trash2,
  Settings as SettingsIcon,
  X,
  ExternalLink,
  Sparkles,
  FileText,
  MousePointer,
  CheckCircle2,
} from 'lucide-react';

interface DesktopViewProps {
  language: Language;
  cursorX: number; // %
  cursorY: number; // %
  isLeftPressed: boolean;
  isRightPressed: boolean;
  isDragging?: boolean;
  lastClick: { type: 'left' | 'right' | 'double'; timestamp: number; x: number; y: number } | null;
  onOpenApp: (appId: string) => void;
  onLogEvent: (type: any, desc: string) => void;
}

export const DesktopView: React.FC<DesktopViewProps> = ({
  language,
  cursorX,
  cursorY,
  isLeftPressed,
  isRightPressed,
  isDragging = false,
  lastClick,
  onOpenApp,
  onLogEvent,
}) => {
  const [items, setItems] = useState<DesktopItem[]>([
    { id: 'computer', title: { fa: 'کامپیوتر من', en: 'My Computer' }, icon: 'computer', x: 10, y: 12, type: 'app', color: 'from-blue-500 to-indigo-600' },
    { id: 'docs', title: { fa: 'اسناد و فایل‌ها', en: 'Documents' }, icon: 'folder', x: 10, y: 36, type: 'folder', color: 'from-amber-400 to-amber-600' },
    { id: 'paint', title: { fa: 'برنامه نقاشی', en: 'Paint Board' }, icon: 'paint', x: 10, y: 60, type: 'app', color: 'from-pink-500 to-rose-600' },
    { id: 'game', title: { fa: 'تست کلیک CPS', en: 'Click Game' }, icon: 'game', x: 32, y: 12, type: 'game', color: 'from-emerald-400 to-teal-600' },
    { id: 'trash', title: { fa: 'سطل زباله', en: 'Recycle Bin' }, icon: 'trash', x: 32, y: 36, type: 'trash', color: 'from-slate-500 to-slate-700' },
    { id: 'settings', title: { fa: 'تنظیمات موس', en: 'Mouse Settings' }, icon: 'settings', x: 32, y: 60, type: 'app', color: 'from-purple-500 to-violet-600' },
  ]);

  const [activeWindow, setActiveWindow] = useState<{ id: string; title: string; content: React.ReactNode } | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({ visible: false, x: 0, y: 0, targetItemId: null });
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Handle click actions from virtual cursor
  useEffect(() => {
    if (!lastClick) return;

    // Convert cursor position to check hit test with items
    const hitItem = items.find((item) => {
      const dx = Math.abs(cursorX - item.x);
      const dy = Math.abs(cursorY - item.y);
      return dx < 8 && dy < 12; // hit radius
    });

    if (lastClick.type === 'right') {
      // Open Context Menu at cursor X, Y
      setContextMenu({
        visible: true,
        x: Math.min(cursorX, 70), // prevent menu overflow
        y: Math.min(cursorY, 65),
        targetItemId: hitItem ? hitItem.id : null,
      });
      onLogEvent('right_click', `کلیک راست در موقعیت X:${cursorX.toFixed(0)} Y:${cursorY.toFixed(0)}`);
    } else if (lastClick.type === 'double') {
      if (hitItem) {
        handleOpenItem(hitItem.id);
        onLogEvent('double_click', `دو کلیک چپ روی ${hitItem.title[language]}`);
      }
      setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null });
    } else if (lastClick.type === 'left') {
      if (hitItem) {
        setSelectedId(hitItem.id);
        setDraggedId(hitItem.id);
      } else {
        setSelectedId(null);
      }
      setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null });
      onLogEvent('left_click', `کلیک چپ در X:${cursorX.toFixed(0)} Y:${cursorY.toFixed(0)}`);
    }
  }, [lastClick]);

  // Handle Dragging items when cursor moves
  useEffect(() => {
    const activeDrag = isLeftPressed || isDragging;

    if (activeDrag) {
      // Find item under cursor or fallback to currently selected item
      if (!draggedId) {
        const hitItem = items.find((item) => {
          const dx = Math.abs(cursorX - item.x);
          const dy = Math.abs(cursorY - item.y);
          return dx < 12 && dy < 16;
        });

        const targetId = hitItem ? hitItem.id : selectedId;
        if (targetId) {
          setDraggedId(targetId);
          setSelectedId(targetId);
        }
      } else {
        // Move dragged item along with cursor
        setItems((prev) =>
          prev.map((item) => (item.id === draggedId ? { ...item, x: cursorX, y: cursorY } : item))
        );
      }
    } else {
      if (draggedId) {
        setDraggedId(null);
      }
    }
  }, [isLeftPressed, isDragging, cursorX, cursorY, draggedId, selectedId]);

  // Open item logic
  const handleOpenItem = (itemId: string) => {
    if (itemId === 'paint') {
      onOpenApp('paint');
      return;
    }
    if (itemId === 'game') {
      onOpenApp('game');
      return;
    }
    if (itemId === 'settings') {
      onOpenApp('settings');
      return;
    }

    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    if (itemId === 'computer') {
      setActiveWindow({
        id: 'computer',
        title: item.title[language],
        content: (
          <div className="p-4 text-xs space-y-3">
            <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700">
              <Monitor className="text-cyan-400" size={28} />
              <div>
                <div className="font-bold text-slate-100">درایو اصلی (C:)</div>
                <div className="text-[10px] text-slate-400">۱۲۰ گیگابایت آزاد از ۵۰۰ گیگابایت</div>
                <div className="w-48 h-2 bg-slate-700 rounded-full mt-1 overflow-hidden">
                  <div className="w-3/4 h-full bg-cyan-400 rounded-full" />
                </div>
              </div>
            </div>
            <div className="text-[11px] text-slate-400">
              موس اختصاصی موبایل با پشتیبانی از حرکت نشانه، کلیک چپ، کلیک راست و ژیروسکوپ به خوبی متصل است.
            </div>
          </div>
        ),
      });
    } else if (itemId === 'docs') {
      setActiveWindow({
        id: 'docs',
        title: item.title[language],
        content: (
          <div className="p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-lg">
              <FileText className="text-amber-400" size={18} />
              <span>راهنمای_استفاده_موس.txt</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-lg">
              <FileText className="text-emerald-400" size={18} />
              <span>پروژه_شبیه‌ساز.docx</span>
            </div>
          </div>
        ),
      });
    } else {
      setActiveWindow({
        id: itemId,
        title: item.title[language],
        content: <div className="p-4 text-xs text-slate-300">محتوای این آیتم با کلیک شما باز شد.</div>,
      });
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'computer': return <Monitor size={24} />;
      case 'folder': return <Folder size={24} />;
      case 'paint': return <Palette size={24} />;
      case 'game': return <Target size={24} />;
      case 'trash': return <Trash2 size={24} />;
      case 'settings': return <SettingsIcon size={24} />;
      default: return <Folder size={24} />;
    }
  };

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 select-none overflow-hidden p-4">
      {/* Wallpaper subtle ambient pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Desktop Icons */}
      {items.map((item) => {
        const isSelected = selectedId === item.id;
        const isBeingDragged = draggedId === item.id;
        return (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            onPointerDown={(e) => {
              e.stopPropagation();
              setSelectedId(item.id);
              setDraggedId(item.id);
            }}
            onPointerMove={(e) => {
              if (draggedId === item.id && e.buttons === 1) {
                const rect = e.currentTarget.parentElement?.getBoundingClientRect();
                if (rect) {
                  const newX = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
                  const newY = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
                  setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, x: newX, y: newY } : i)));
                }
              }
            }}
            onPointerUp={() => setDraggedId(null)}
            className={`absolute flex flex-col items-center justify-center p-2 rounded-xl transition-transform cursor-grab active:cursor-grabbing ${
              isSelected ? 'bg-cyan-500/20 border border-cyan-400/60 shadow-lg backdrop-blur-sm' : 'hover:bg-white/5 border border-transparent'
            } ${isBeingDragged ? 'scale-110 z-20 border-amber-400' : ''}`}
            style={{ left: `${item.x}%`, top: `${item.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md mb-1`}>
              {getIcon(item.icon)}
            </div>
            <span className="text-[11px] font-semibold text-slate-200 text-center max-w-[80px] truncate drop-shadow">
              {item.title[language]}
            </span>
          </div>
        );
      })}

      {/* Pop-up Window */}
      {activeWindow && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 bg-slate-900/95 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md z-30">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800/90 border-b border-slate-700">
            <span className="text-xs font-bold text-slate-100 flex items-center gap-2">
              <Sparkles size={14} className="text-cyan-400" />
              {activeWindow.title}
            </span>
            <button
              onClick={() => setActiveWindow(null)}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          <div className="p-2">{activeWindow.content}</div>
        </div>
      )}

      {/* Context Menu (Right Click Popup) */}
      {contextMenu.visible && (
        <div
          className="absolute z-40 bg-slate-900/95 border border-slate-700/80 rounded-xl shadow-2xl py-1.5 w-48 text-xs text-slate-200 backdrop-blur-md animate-in fade-in zoom-in-95 duration-100"
          style={{ left: `${contextMenu.x}%`, top: `${contextMenu.y}%` }}
        >
          <div className="px-3 py-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 border-b border-slate-800 flex items-center justify-between">
            <span>{t(language, 'contextRightClick')}</span>
            <MousePointer size={12} />
          </div>

          {contextMenu.targetItemId ? (
            <>
              <button
                onClick={() => {
                  handleOpenItem(contextMenu.targetItemId!);
                  setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null });
                }}
                className="w-full text-right px-3 py-2 hover:bg-cyan-500/20 hover:text-cyan-300 flex items-center justify-between"
              >
                <span>{t(language, 'open')}</span>
                <ExternalLink size={13} />
              </button>
              <button
                onClick={() => setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null })}
                className="w-full text-right px-3 py-2 hover:bg-slate-800 flex items-center justify-between"
              >
                <span>{t(language, 'properties')}</span>
                <CheckCircle2 size={13} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null })}
                className="w-full text-right px-3 py-2 hover:bg-cyan-500/20 hover:text-cyan-300"
              >
                {t(language, 'refresh')}
              </button>
              <button
                onClick={() => setContextMenu({ visible: false, x: 0, y: 0, targetItemId: null })}
                className="w-full text-right px-3 py-2 hover:bg-cyan-500/20 hover:text-cyan-300"
              >
                {t(language, 'newFolder')}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
