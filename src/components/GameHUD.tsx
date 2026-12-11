import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Flower2,
  Gamepad2,
  Heart,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { UI_TEXT } from '../story/script';
import {
  EmoteType,
  Language,
  PlayableCharacter,
  StoryBeat,
  StoryChoice,
  TimeOfDayPreset,
  VirtualControlState,
} from '../types/game';
import { MobileTouchControls } from './MobileTouchControls';
import { OfflineIndicator, PWAInstallButton } from './PWAInstallButton';

interface GameHUDProps {
  started: boolean;
  hasSavedProgress: boolean;
  selectedCharacter: PlayableCharacter;
  language: Language;
  currentBeat: StoryBeat;
  warmth: number;
  feelings: number;
  muted: boolean;
  hudHidden: boolean;
  showTouchControls: boolean;
  virtualInputRef: React.MutableRefObject<VirtualControlState>;
  freeRoam: boolean;
  freeTimePreset: TimeOfDayPreset;
  onSelectCharacter: (char: PlayableCharacter) => void;
  onChangeLanguage: (lang: Language) => void;
  onStartNew: () => void;
  onContinueSaved: () => void;
  onReturnToTitle: () => void;
  onAdvanceBeat: () => void;
  onSelectChoice: (choice: StoryChoice) => void;
  onToggleMute: () => void;
  onToggleHud: () => void;
  onToggleTouchControls: () => void;
  onResetCamera: () => void;
  onTriggerEmote: (emote: EmoteType, heartBurst?: boolean) => void;
  onSelectTimePreset: (preset: TimeOfDayPreset) => void;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'banglish', label: 'Banglish' },
];

export const GameHUD: React.FC<GameHUDProps> = ({
  started,
  hasSavedProgress,
  selectedCharacter,
  language,
  currentBeat,
  warmth,
  feelings,
  muted,
  hudHidden,
  showTouchControls,
  virtualInputRef,
  freeRoam,
  freeTimePreset,
  onSelectCharacter,
  onChangeLanguage,
  onStartNew,
  onContinueSaved,
  onReturnToTitle,
  onAdvanceBeat,
  onSelectChoice,
  onToggleMute,
  onToggleHud,
  onToggleTouchControls,
  onResetCamera,
  onTriggerEmote,
  onSelectTimePreset,
}) => {
  const povContent = currentBeat.pov[selectedCharacter];
  const fullText = povContent.text[language];
  const [revealedChars, setRevealedChars] = useState(0);

  useEffect(() => {
    setRevealedChars(0);
    if (!started || freeRoam) return;
    const len = fullText.length;
    const timer = window.setInterval(() => {
      setRevealedChars((prev) => {
        if (prev >= len) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 16);
    return () => window.clearInterval(timer);
  }, [fullText, started, freeRoam, currentBeat.id, selectedCharacter]);

  const isTypingDone = revealedChars >= fullText.length;
  const shownText = isTypingDone ? fullText : fullText.slice(0, revealedChars);

  const activeCharLabel = selectedCharacter === 'itachi' ? 'Itachi' : 'Adiba';

  const speakerName =
    povContent.speaker === 'adiba'
      ? 'Adiba'
      : povContent.speaker === 'itachi'
        ? 'Itachi'
        : povContent.speaker === 'thought'
          ? `${activeCharLabel} · ${UI_TEXT.onuvutiLabel[language]}`
          : UI_TEXT.narratorLabel[language];

  const speakerAccent =
    povContent.speaker === 'adiba'
      ? 'text-teal-300'
      : povContent.speaker === 'itachi'
        ? 'text-amber-300'
        : povContent.speaker === 'thought'
          ? 'text-rose-300'
          : 'text-slate-300';

  const topBar = (
    <header className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
      {/* Left: Moment Title & Metadata */}
      <div className="pointer-events-auto flex flex-col gap-0.5 rounded-xl bg-[#101522]/85 px-4 py-2 border border-white/10">
        {started ? (
          <>
            <span className="font-display text-sm font-semibold text-amber-100 whitespace-nowrap">
              {currentBeat.momentTitle[language]}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
              <span>{currentBeat.timeLabel[language]}</span>
              <span aria-hidden="true">·</span>
              <span>POV: {activeCharLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {UI_TEXT.warmthLabel[language]} {warmth}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {UI_TEXT.feelingsLabel[language]} {feelings}
              </span>
            </div>
          </>
        ) : (
          <span className="font-display text-base font-semibold text-amber-100 whitespace-nowrap">
            {UI_TEXT.gameTitle[language]}
          </span>
        )}
      </div>

      {/* Right: Install PWA, Touch Controls, Camera Reset, Language Switcher, Mute, Hide HUD */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-2">
        <PWAInstallButton language={language} />

        {started && (
          <button
            type="button"
            onClick={onToggleTouchControls}
            aria-label="Toggle touch controls"
            title="Touch D-Pad / Jump / Crouch"
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showTouchControls
                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                : 'bg-[#101522]/85 border-white/10 text-slate-200 hover:bg-white/10'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Touch Pad</span>
          </button>
        )}

        <button
          type="button"
          onClick={onResetCamera}
          title="Reset camera angle (R)"
          className="flex items-center gap-1.5 rounded-xl bg-[#101522]/85 border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Camera className="h-3.5 w-3.5 text-amber-300" />
          <span className="hidden sm:inline">{UI_TEXT.resetCam[language]}</span>
        </button>

        <div
          className="flex items-center gap-1 rounded-xl bg-[#101522]/85 p-1 border border-white/10"
          role="group"
          aria-label="Language"
        >
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLanguage(item.code)}
              className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === item.code
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#101522]/85 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {started && (
          <button
            type="button"
            onClick={onToggleHud}
            className="flex items-center gap-1.5 rounded-xl bg-[#101522]/85 border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hudHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">
              {hudHidden ? UI_TEXT.showHud[language] : UI_TEXT.hideHud[language]}
            </span>
          </button>
        )}
      </div>
    </header>
  );

  // Title & Character Choice Screen
  if (!started) {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end items-center pb-6 px-4">
        {topBar}
        <OfflineIndicator language={language} />
        <div className="pointer-events-auto w-full max-w-2xl rounded-2xl bg-[#101522]/90 border border-white/12 p-6 shadow-2xl">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-amber-50">
              {UI_TEXT.gameTitle[language]}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {UI_TEXT.subtitle[language]}
            </p>
          </div>

          {/* Character Selector (Same Story, Choose FOV/POV) */}
          <div className="mt-5">
            <p className="text-xs font-medium text-amber-200/90 mb-2">
              {UI_TEXT.chooseCharacter[language]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onSelectCharacter('itachi')}
                className={`flex flex-col items-start gap-1 rounded-xl p-3.5 text-left border transition-colors cursor-pointer ${
                  selectedCharacter === 'itachi'
                    ? 'bg-rose-500/18 border-rose-400/70 text-white'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="font-display text-sm font-semibold text-amber-200">
                  {UI_TEXT.playAsItachi[language]}
                </span>
                <span className="text-xs leading-relaxed text-slate-300">
                  {UI_TEXT.itachiDesc[language]}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectCharacter('adiba')}
                className={`flex flex-col items-start gap-1 rounded-xl p-3.5 text-left border transition-colors cursor-pointer ${
                  selectedCharacter === 'adiba'
                    ? 'bg-teal-500/18 border-teal-400/70 text-white'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="font-display text-sm font-semibold text-teal-200">
                  {UI_TEXT.playAsAdiba[language]}
                </span>
                <span className="text-xs leading-relaxed text-slate-300">
                  {UI_TEXT.adibaDesc[language]}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              {UI_TEXT.exploreHint[language]}
            </span>
            <div className="flex items-center gap-2 ml-auto">
              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onContinueSaved}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/12 text-sm font-medium text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {UI_TEXT.continueStory[language]}
                </button>
              )}
              <button
                type="button"
                onClick={onStartNew}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-sm font-semibold text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {UI_TEXT.startStory[language]}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (hudHidden) {
    return (
      <div className="pointer-events-none absolute inset-0 z-10">
        {topBar}
        <OfflineIndicator language={language} />
        {showTouchControls && <MobileTouchControls virtualInputRef={virtualInputRef} />}
      </div>
    );
  }

  const emoteStrip = (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => onTriggerEmote('wave', false)}
        className="flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        <span>{UI_TEXT.emoteWave[language]}</span>
      </button>
      <button
        type="button"
        onClick={() => onTriggerEmote('offer_tulip', true)}
        className="flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
      >
        <Flower2 className="h-3.5 w-3.5 text-orange-400" />
        <span>{UI_TEXT.emoteTulip[language]}</span>
      </button>
      <button
        type="button"
        onClick={() => onTriggerEmote('blush', true)}
        className="flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
      >
        <Heart className="h-3.5 w-3.5 text-rose-400" />
        <span>{UI_TEXT.emoteNervous[language]}</span>
      </button>
      <button
        type="button"
        onClick={() => onTriggerEmote('tease_bonk', false)}
        className="flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
      >
        <Sparkles className="h-3.5 w-3.5 text-teal-300" />
        <span>{UI_TEXT.emoteTease[language]}</span>
      </button>
    </div>
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end items-center pb-5 px-4"
      onClickCapture={(e) => {
        if (e.detail > 0 && e.target instanceof HTMLElement) {
          const btn = e.target.closest('button');
          if (btn) window.setTimeout(() => btn.blur(), 0);
        }
      }}
    >
      {topBar}
      <OfflineIndicator language={language} />
      {showTouchControls && <MobileTouchControls virtualInputRef={virtualInputRef} />}

      <div className="pointer-events-auto w-full max-w-[780px] rounded-2xl bg-[#101522]/90 border border-white/12 p-5 shadow-2xl">
        {freeRoam ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-amber-100">
                  {UI_TEXT.epilogueTitle[language]}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  {UI_TEXT.epilogueSub[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={onReturnToTitle}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{UI_TEXT.replayFromStart[language]}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectTimePreset('day')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    freeTimePreset === 'day'
                      ? 'bg-sky-400 text-slate-950 font-semibold'
                      : 'bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.timeDay[language]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTimePreset('sunset')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    freeTimePreset === 'sunset'
                      ? 'bg-orange-400 text-slate-950 font-semibold'
                      : 'bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <Sunrise className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.timeSunset[language]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTimePreset('starlight')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    freeTimePreset === 'starlight'
                      ? 'bg-indigo-400 text-slate-950 font-semibold'
                      : 'bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.timeStarlight[language]}</span>
                </button>
              </div>
              {emoteStrip}
            </div>

            <div className="text-xs text-slate-400 border-t border-white/10 pt-2.5">
              {UI_TEXT.exploreHint[language]}
            </div>
          </div>
        ) : currentBeat.exploreObjective ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-semibold text-amber-200">
                  {currentBeat.exploreObjective.label[selectedCharacter][language]}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">
                  {fullText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              {emoteStrip}
              <span className="text-xs text-slate-400">
                {UI_TEXT.exploreHint[language]}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={`font-display text-sm font-semibold ${speakerAccent}`}>
                {speakerName}
              </span>
              {emoteStrip}
            </div>

            <div
              onClick={() => {
                if (!isTypingDone) setRevealedChars(fullText.length);
              }}
              className="cursor-pointer"
            >
              <p
                className={`text-[15px] sm:text-base leading-relaxed ${
                  povContent.speaker === 'thought'
                    ? 'italic text-rose-100/95'
                    : 'text-slate-100'
                }`}
              >
                {shownText}
              </p>

              {isTypingDone && povContent.onuvuti && (
                <p className="mt-2.5 border-t border-white/10 pt-2.5 text-xs sm:text-sm italic leading-relaxed text-rose-200/90">
                  {povContent.onuvuti[language]}
                </p>
              )}
            </div>

            {isTypingDone && (
              <div className="mt-1 flex flex-col gap-2">
                {povContent.choices && povContent.choices.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {povContent.choices.map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => onSelectChoice(choice)}
                        className="group flex items-center justify-between gap-3 rounded-xl bg-white/8 hover:bg-amber-500/20 border border-white/10 hover:border-amber-400/50 px-4 py-2.5 text-left text-sm font-medium text-slate-100 transition-colors cursor-pointer"
                      >
                        <span>{choice.text[language]}</span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-amber-300 opacity-70 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400 hidden sm:inline">
                      {UI_TEXT.exploreHint[language]}
                    </span>
                    <button
                      type="button"
                      onClick={onAdvanceBeat}
                      className="ml-auto flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{UI_TEXT.continueBtn[language]}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
