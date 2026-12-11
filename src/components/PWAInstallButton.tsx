import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/game';

interface PWAInstallButtonProps {
  language: Language;
}

const LABELS = {
  installBtn: {
    en: 'Install App',
    bn: 'অ্যাপ ইনস্টল',
    banglish: 'Install App',
  },
  installIosBtn: {
    en: 'Add to Phone',
    bn: 'ফোনে সেভ',
    banglish: 'Phone-e Save',
  },
  iosTitle: {
    en: 'Install on iPhone / iPad',
    bn: 'আইফোনে ইনস্টল করুন',
    banglish: 'iPhone / iPad-e Install Koro',
  },
  iosStep1: {
    en: '1. Tap the Share button in Safari.',
    bn: '১. Safari-র Share বাটনে ট্যাপ করুন।',
    banglish: '1. Safari-te Share button-e tap koro.',
  },
  iosStep2: {
    en: '2. Tap "Add to Home Screen".',
    bn: '২. "Add to Home Screen" সিলেক্ট করুন।',
    banglish: '2. "Add to Home Screen" tap koro.',
  },
  close: {
    en: 'Close',
    bn: 'বন্ধ করুন',
    banglish: 'Close',
  },
  offline: {
    en: 'Offline Mode — Playing from cache',
    bn: 'অফলাইন মোড — ক্যাশ থেকে চলছে',
    banglish: 'Offline Mode — Cache theke cholche',
  },
};

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ language }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" />
        <span>{LABELS.installBtn[language]}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 rounded-xl bg-[#101522]/85 border border-white/10 px-3 py-2 text-xs font-medium text-emerald-300 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>{LABELS.installIosBtn[language]}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-[#101522] border border-white/15 p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-amber-100">
                  {LABELS.iosTitle[language]}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-slate-300">
                <p>{LABELS.iosStep1[language]}</p>
                <p>{LABELS.iosStep2[language]}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-amber-500 hover:bg-amber-400 py-2 text-sm font-semibold text-slate-950 transition-colors cursor-pointer"
              >
                {LABELS.close[language]}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC<{ language: Language }> = ({ language }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="pointer-events-none fixed top-16 left-5 z-30 flex items-center gap-2 rounded-xl bg-amber-500/95 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg">
      <WifiOff className="h-3.5 w-3.5" />
      <span>{LABELS.offline[language]}</span>
    </div>
  );
};
