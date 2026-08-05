export type Language = 'fa' | 'en';

export type ControlMode = 'trackpad' | 'direct' | 'joystick' | 'gyro';

export type CursorSkin = 'standard' | 'crosshair' | 'neon' | 'retro' | 'gamer' | 'laser' | 'hand';

export type CursorSize = 'small' | 'medium' | 'large' | 'xlarge';

export type SoundType = 'mechanical' | 'soft' | 'digital' | 'silent';

export interface MouseState {
  x: number; // percentage or px within canvas
  y: number;
  vx: number;
  vy: number;
  isLeftPressed: boolean;
  isRightPressed: boolean;
  isMiddlePressed: boolean;
  isDragging: boolean;
  draggedItemId: string | null;
  lastClickTime: number;
  lastClickType: 'left' | 'right' | 'middle' | null;
}

export interface Settings {
  language: Language;
  controlMode: ControlMode;
  sensitivity: number; // 0.5 to 3.0
  cursorSize: CursorSize;
  cursorSkin: CursorSkin;
  soundType: SoundType;
  soundVolume: number; // 0 to 1
  vibrationEnabled: boolean;
  vibrationIntensity: number; // duration in ms (10ms to 100ms)
  trailEnabled: boolean;
  trailColor: string;
  invertScroll: boolean;
  gyroSensitivity: number;
  autoHideControlsInFullscreen: boolean;
  showClickAnimations: boolean;
}

export interface DesktopItem {
  id: string;
  title: { fa: string; en: string };
  icon: string; // lucide icon name or emoji
  x: number; // percentage inside desktop canvas (0 to 100)
  y: number; // percentage inside desktop canvas (0 to 100)
  type: 'folder' | 'app' | 'drawing' | 'game' | 'trash' | 'doc';
  color?: string;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  targetItemId: string | null;
}

export interface MouseEventLog {
  id: string;
  timestamp: string;
  type: 'left_click' | 'right_click' | 'double_click' | 'middle_click' | 'drag' | 'scroll' | 'move';
  x: number;
  y: number;
  description: string;
}
