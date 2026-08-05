import { Language } from '../types';

export const translations = {
  fa: {
    appTitle: 'شبیه‌ساز موس اختصاصی موبایل',
    subTitle: 'کنترل کامل فلش موس، کلیک چپ، کلیک راست و اسکرول روی گوشی',
    leftClick: 'کلیک چپ',
    rightClick: 'کلیک راست',
    middleClick: 'کلیک وسط',
    scroll: 'اسکرول',
    scrollUp: 'اسکرول بالا',
    scrollDown: 'اسکرول پایین',
    trackpad: 'تچ‌پد لمسی',
    joystick: 'جوی‌استیک',
    directTouch: 'لمس مستقیم',
    gyro: 'حسگر حرکتی (ژیروسکوپ)',
    
    // Modes
    modeDesktop: 'دسکتاپ تعاملی',
    modeMobileHome: 'صفحه هوم موبایل',
    modePaint: 'بوم نقاشی',
    modeGame: 'تست سرعت کلیک',
    modeLogs: 'گزارش رویدادها',
    modeBrowser: 'مرورگر وب موبایل',
    
    // Floating Mouse Overlay
    floatingMouse: 'موس شناور گوشه صفحه',
    floatingMouseNotice: 'موس کوچک قابل جابجایی در مرورگرها و برنامه‌ها',
    dragMiniMouse: 'برای جابجایی لمس کنید و بکشید',
    snapCorner: 'انتقال به گوشه',
    snapTL: 'بالا-چپ',
    snapTR: 'بالا-راست',
    snapBL: 'پایین-چپ',
    snapBR: 'پایین-راست',
    miniPad: 'تاچ‌پد فشرده',
    showFloatingWidget: 'نمایش ویجت موس شناور',
    
    // Skins & Sizes
    cursorSkin: 'ظاهر نشانه موس',
    standard: 'استاندارد (فلش سفید)',
    crosshair: 'نشانه نشانه‌گیری (+)',
    neon: 'نئون دیجیتال',
    retro: 'کلاسیک / پیکسلی',
    gamer: 'گیمینگ RGB',
    laser: 'لیزر قرمز',
    hand: 'دست اشاره',
    
    cursorSize: 'اندازه نشانه موس',
    small: 'کوچک',
    medium: 'متوسط',
    large: 'بزرگ',
    xlarge: 'خیلی بزرگ',
    
    // Settings
    settings: 'تنظیمات موس',
    sensitivity: 'حساسیت و سرعت حرکت موس',
    soundType: 'نوع صدای کلیک',
    mechanical: 'سوئیچ مکانیکی',
    soft: 'لمسی نرم (تاچ‌پد)',
    digital: 'صدای دیجیتال',
    silent: 'بی‌صدا',
    volume: 'شدت صدای کلیک',
    vibration: 'بازخورد لرزشی (ویبره)',
    vibrationIntensity: 'شدت ویبره کلیک',
    trail: 'نمایش دنباله نورانی موس',
    invertScroll: 'معکوس کردن جهت اسکرول',
    language: 'زبان / Language',
    close: 'بستن',
    save: 'ذخیره تنظیمات',
    reset: 'بازنشانی به پیش‌فرض',
    
    // Gestures help
    helpTitle: 'راهنمای حرکات و کلیک در موبایل',
    gesture1: 'یک بار لمس تچ‌پد: کلیک چپ',
    gesture2: 'دو انگشت لمس همزمان (یا نگه داشتن): کلیک راست',
    gesture3: 'دوبار ضربه سریع: دو کلیک چپ (Double Click)',
    gesture4: 'نگه داشتن و کشیدن (Drag): جابجایی آیکون‌ها و پنجره‌ها',
    gesture5: 'نوار اسکرول کناری: حرکت بالا و پایین صفحه',
    
    // Desktop items & Context Menu
    myComputer: 'کامپیوتر من',
    documents: 'اسناد و فایل‌ها',
    paintApp: 'برنامه نقاشی',
    clickGame: 'چالش کلیک سریع',
    trash: 'سطل زباله',
    settingsApp: 'تنظیمات سیستم',
    
    // Context menu actions
    open: 'باز کردن (کلیک چپ)',
    contextRightClick: 'منوی راست کلیک فعال شد',
    properties: 'ویژگی‌های آیتم',
    deleteItem: 'حذف آیتم',
    refresh: 'بروزرسانی دسکتاپ',
    newFolder: 'پوشه جدید',
    changeWallpaper: 'تغییر تصویر پس‌زمینه',
    
    // Log items
    lastAction: 'آخرین اقدام:',
    totalClicks: 'کل کلیک‌ها:',
    cpsScore: 'امتیاز کلیک در ثانیه (CPS):',
    clickRightCount: 'کلیک راست:',
    clickLeftCount: 'کلیک چپ:',
    startTest: 'شروع آزمون سرعت کلیک (۱۰ ثانیه)',
    testRunning: 'روی هدف‌ها کلیک کنید!',
    testFinished: 'پایان آزمون! نتیجه شما:',
  },
  en: {
    appTitle: 'Mobile Mouse Simulator',
    subTitle: 'Full mouse pointer control with left click, right click & scroll',
    leftClick: 'Left Click',
    rightClick: 'Right Click',
    middleClick: 'Middle Click',
    scroll: 'Scroll',
    scrollUp: 'Scroll Up',
    scrollDown: 'Scroll Down',
    trackpad: 'Touchpad',
    joystick: 'Joystick',
    directTouch: 'Direct Touch',
    gyro: 'Gyro Sensor',
    
    // Modes
    modeDesktop: 'Interactive Desktop',
    modeMobileHome: 'Mobile Home Screen',
    modePaint: 'Paint Canvas',
    modeGame: 'CPS Click Speed Test',
    modeLogs: 'Event Log',
    modeBrowser: 'Mobile Web Browser',
    
    // Floating Mouse Overlay
    floatingMouse: 'Corner Floating Mini Mouse',
    floatingMouseNotice: 'Movable mini mouse for browsers & apps',
    dragMiniMouse: 'Touch & drag to move',
    snapCorner: 'Snap to Corner',
    snapTL: 'Top-Left',
    snapTR: 'Top-Right',
    snapBL: 'Bottom-Left',
    snapBR: 'Bottom-Right',
    miniPad: 'Compact Trackpad',
    showFloatingWidget: 'Show Floating Mouse Widget',
    
    // Skins & Sizes
    cursorSkin: 'Pointer Appearance',
    standard: 'Standard Arrow',
    crosshair: 'Target Crosshair (+)',
    neon: 'Cyber Neon',
    retro: 'Pixel Retro',
    gamer: 'Gamer RGB',
    laser: 'Red Laser',
    hand: 'Pointer Hand',
    
    cursorSize: 'Pointer Size',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    xlarge: 'Extra Large',
    
    // Settings
    settings: 'Mouse Settings',
    sensitivity: 'Pointer Speed & Sensitivity',
    soundType: 'Click Sound Effect',
    mechanical: 'Mechanical Switch',
    soft: 'Soft Touchpad Tap',
    digital: 'Digital Tone',
    silent: 'Mute',
    volume: 'Click Volume',
    vibration: 'Haptic Vibration Feedback',
    vibrationIntensity: 'Vibration Intensity',
    trail: 'Cursor Glow Trail',
    invertScroll: 'Invert Scroll Direction',
    language: 'Language / زبان',
    close: 'Close',
    save: 'Save Settings',
    reset: 'Reset Defaults',
    
    // Gestures help
    helpTitle: 'Mobile Touch Controls Guide',
    gesture1: 'Single Finger Tap: Left Click',
    gesture2: 'Two Finger Tap (or Hold): Right Click',
    gesture3: 'Double Tap: Double Left Click',
    gesture4: 'Touch & Hold Drag: Move Icons & Draw',
    gesture5: 'Side Scroll Wheel: Vertical Scrolling',
    
    // Desktop items & Context Menu
    myComputer: 'My Computer',
    documents: 'My Documents',
    paintApp: 'Paint Board',
    clickGame: 'Click Speed Game',
    trash: 'Recycle Bin',
    settingsApp: 'Mouse Settings',
    
    // Context menu actions
    open: 'Open (Left Click)',
    contextRightClick: 'Right Click Menu Activated',
    properties: 'Item Properties',
    deleteItem: 'Delete Item',
    refresh: 'Refresh Desktop',
    newFolder: 'New Folder',
    changeWallpaper: 'Change Background',
    
    // Log items
    lastAction: 'Last Action:',
    totalClicks: 'Total Clicks:',
    cpsScore: 'Clicks Per Second (CPS):',
    clickRightCount: 'Right Clicks:',
    clickLeftCount: 'Left Clicks:',
    startTest: 'Start Click Test (10s)',
    testRunning: 'Click the target fast!',
    testFinished: 'Test Finished! Your Score:',
  }
};

export function t(lang: Language, key: keyof typeof translations['fa']): string {
  return translations[lang]?.[key] || translations['en']?.[key] || key;
}
