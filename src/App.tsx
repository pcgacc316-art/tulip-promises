import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameHUD } from './components/GameHUD';
import { MeadowViewport } from './components/MeadowViewport';
import { STORY_BEATS } from './story/script';
import { SoundEngine } from './three/audio';
import {
  EmoteType,
  GameProgress,
  Language,
  PlayableCharacter,
  StoryChoice,
  TimeOfDayPreset,
  VirtualControlState,
} from './types/game';

const STORAGE_KEY = 'tulip_promises_anbu_v2';

const DEFAULT_PROGRESS: GameProgress = {
  started: false,
  selectedCharacter: 'itachi',
  language: 'en',
  currentBeatId: 'b01_morning',
  warmth: 0,
  feelings: 0,
  tulipsCollected: 0,
  epilogueUnlocked: false,
};

function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    const validBeat =
      parsed.currentBeatId && STORY_BEATS[parsed.currentBeatId]
        ? parsed.currentBeatId
        : 'b01_morning';
    const validChar: PlayableCharacter =
      parsed.selectedCharacter === 'adiba' ? 'adiba' : 'itachi';
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      selectedCharacter: validChar,
      currentBeatId: validBeat,
      started: false,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(loadProgress);
  const [hasSavedProgress, setHasSavedProgress] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<GameProgress>;
      return Boolean(parsed.currentBeatId && parsed.currentBeatId !== 'b01_morning');
    } catch {
      return false;
    }
  });
  const [muted, setMuted] = useState(false);
  const [hudHidden, setHudHidden] = useState(false);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  });
  const [freeRoam, setFreeRoam] = useState(false);
  const [freeTimePreset, setFreeTimePreset] = useState<TimeOfDayPreset>('starlight');
  const [resetCameraSignal, setResetCameraSignal] = useState(0);
  const [activeEmote, setActiveEmote] = useState<{
    id: number;
    target: 'itachi' | 'adiba';
    emote: EmoteType;
    heartBurst?: boolean;
  } | null>(null);

  const audioRef = useRef<SoundEngine | null>(null);
  const emoteCounterRef = useRef(1);
  const virtualInputRef = useRef<VirtualControlState>({
    fwd: 0,
    right: 0,
    jump: false,
    crouch: false,
  });

  useEffect(() => {
    const engine = new SoundEngine();
    audioRef.current = engine;
    return () => {
      engine.dispose();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      if (progress.currentBeatId !== 'b01_morning' || progress.epilogueUnlocked) {
        setHasSavedProgress(true);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const currentBeat = useMemo(
    () => STORY_BEATS[progress.currentBeatId] ?? STORY_BEATS.b01_morning,
    [progress.currentBeatId],
  );

  const activeTimePhase = useMemo(() => {
    if (!progress.started) return 0;
    if (freeRoam) {
      return freeTimePreset === 'day' ? 0.0 : freeTimePreset === 'sunset' ? 0.54 : 1.0;
    }
    return currentBeat.timePhase;
  }, [progress.started, freeRoam, freeTimePreset, currentBeat.timePhase]);

  useEffect(() => {
    audioRef.current?.setTimePhase(activeTimePhase);
  }, [activeTimePhase]);

  useEffect(() => {
    if (!progress.started || freeRoam) return;
    if (currentBeat.itachiEmote) {
      setActiveEmote({
        id: emoteCounterRef.current++,
        target: 'itachi',
        emote: currentBeat.itachiEmote,
        heartBurst: currentBeat.heartBurst,
      });
    }
    if (currentBeat.adibaEmote) {
      setActiveEmote({
        id: emoteCounterRef.current++,
        target: 'adiba',
        emote: currentBeat.adibaEmote,
        heartBurst: currentBeat.heartBurst,
      });
    }
    if (currentBeat.heartBurst) {
      audioRef.current?.playHeartBurst();
    }
  }, [currentBeat, progress.started, freeRoam]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if ((e.key === 'h' || e.key === 'H') && progress.started) {
        setHudHidden((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        setResetCameraSignal((c) => c + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [progress.started]);

  const handleStartNew = useCallback(() => {
    audioRef.current?.init();
    audioRef.current?.playChoiceChime();
    setFreeRoam(false);
    setHudHidden(false);
    setResetCameraSignal((c) => c + 1);
    setProgress((prev) => ({
      ...prev,
      started: true,
      currentBeatId: 'b01_morning',
      warmth: 0,
      feelings: 0,
      tulipsCollected: 0,
    }));
  }, []);

  const handleContinueSaved = useCallback(() => {
    audioRef.current?.init();
    audioRef.current?.playChoiceChime();
    setFreeRoam(false);
    setHudHidden(false);
    setResetCameraSignal((c) => c + 1);
    setProgress((prev) => ({
      ...prev,
      started: true,
    }));
  }, []);

  const handleReturnToTitle = useCallback(() => {
    virtualInputRef.current = { fwd: 0, right: 0, jump: false, crouch: false };
    setFreeRoam(false);
    setHudHidden(false);
    setResetCameraSignal((c) => c + 1);
    setProgress((prev) => ({
      ...prev,
      started: false,
    }));
  }, []);

  const handleAdvanceBeat = useCallback(() => {
    audioRef.current?.init();
    if (currentBeat.isEnding) {
      audioRef.current?.playHeartBurst();
      setProgress((prev) => ({
        ...prev,
        epilogueUnlocked: true,
      }));
      setFreeRoam(true);
      setFreeTimePreset('starlight');
      return;
    }
    if (currentBeat.nextBeatId && STORY_BEATS[currentBeat.nextBeatId]) {
      audioRef.current?.playChoiceChime();
      const nextBeat = STORY_BEATS[currentBeat.nextBeatId];
      setProgress((prev) => ({
        ...prev,
        currentBeatId: nextBeat.id,
      }));
    }
  }, [currentBeat]);

  const handleSelectChoice = useCallback((choice: StoryChoice) => {
    audioRef.current?.init();
    if (choice.heartBurst) {
      audioRef.current?.playHeartBurst();
    } else {
      audioRef.current?.playChoiceChime();
    }
    if (choice.itachiEmote) {
      setActiveEmote({
        id: emoteCounterRef.current++,
        target: 'itachi',
        emote: choice.itachiEmote,
        heartBurst: choice.heartBurst,
      });
    } else if (choice.adibaEmote) {
      setActiveEmote({
        id: emoteCounterRef.current++,
        target: 'adiba',
        emote: choice.adibaEmote,
        heartBurst: choice.heartBurst,
      });
    }
    const nextBeat = STORY_BEATS[choice.nextBeatId];
    if (nextBeat) {
      setProgress((prev) => ({
        ...prev,
        currentBeatId: nextBeat.id,
        warmth: prev.warmth + choice.warmthDelta,
        feelings: prev.feelings + choice.feelingsDelta,
      }));
    }
  }, []);

  const handleObjectiveReached = useCallback(() => {
    const obj = currentBeat.exploreObjective;
    if (!obj) return;
    audioRef.current?.playObjectiveComplete();
    const nextBeat = STORY_BEATS[obj.nextBeatId];
    if (nextBeat) {
      setProgress((prev) => ({
        ...prev,
        currentBeatId: nextBeat.id,
        tulipsCollected: obj.kind === 'tulips' ? prev.tulipsCollected + 1 : prev.tulipsCollected,
      }));
    }
  }, [currentBeat]);

  const handleToggleMute = useCallback(() => {
    audioRef.current?.init();
    setMuted((prev) => {
      const next = !prev;
      audioRef.current?.setMuted(next);
      return next;
    });
  }, []);

  const handleTriggerEmote = useCallback(
    (emote: EmoteType, heartBurst = false) => {
      audioRef.current?.init();
      if (heartBurst) {
        audioRef.current?.playHeartBurst();
      } else {
        audioRef.current?.playChoiceChime();
      }
      setActiveEmote({
        id: emoteCounterRef.current++,
        target: progress.selectedCharacter,
        emote,
        heartBurst,
      });
    },
    [progress.selectedCharacter],
  );

  const handleFootstep = useCallback(() => {
    audioRef.current?.playFootstep();
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#101522]">
      <MeadowViewport
        started={progress.started}
        beatId={currentBeat.id}
        selectedCharacter={progress.selectedCharacter}
        timePhase={activeTimePhase}
        cameraPreset={
          !progress.started
            ? 'meadow_wide'
            : freeRoam
              ? 'free_follow'
              : currentBeat.camera
        }
        resetCameraSignal={resetCameraSignal}
        itachiTarget={currentBeat.itachiTarget}
        adibaTarget={currentBeat.adibaTarget}
        itachiFace={currentBeat.itachiFace}
        adibaFace={currentBeat.adibaFace}
        heldTulip={Boolean(currentBeat.heldTulip)}
        vestGiven={Boolean(currentBeat.vestGiven) || freeRoam}
        exploreObjective={progress.started && !freeRoam ? currentBeat.exploreObjective : undefined}
        freeRoam={freeRoam}
        activeEmote={activeEmote}
        virtualInputRef={virtualInputRef}
        onObjectiveReached={handleObjectiveReached}
        onFootstep={handleFootstep}
      />

      <GameHUD
        started={progress.started}
        hasSavedProgress={hasSavedProgress}
        selectedCharacter={progress.selectedCharacter}
        language={progress.language}
        currentBeat={currentBeat}
        warmth={progress.warmth}
        feelings={progress.feelings}
        muted={muted}
        hudHidden={hudHidden}
        showTouchControls={showTouchControls}
        virtualInputRef={virtualInputRef}
        freeRoam={freeRoam}
        freeTimePreset={freeTimePreset}
        onSelectCharacter={(selectedCharacter: PlayableCharacter) =>
          setProgress((prev) => ({ ...prev, selectedCharacter }))
        }
        onChangeLanguage={(language: Language) =>
          setProgress((prev) => ({ ...prev, language }))
        }
        onStartNew={handleStartNew}
        onContinueSaved={handleContinueSaved}
        onReturnToTitle={handleReturnToTitle}
        onAdvanceBeat={handleAdvanceBeat}
        onSelectChoice={handleSelectChoice}
        onToggleMute={handleToggleMute}
        onToggleHud={() => setHudHidden((prev) => !prev)}
        onToggleTouchControls={() => setShowTouchControls((prev) => !prev)}
        onResetCamera={() => setResetCameraSignal((c) => c + 1)}
        onTriggerEmote={handleTriggerEmote}
        onSelectTimePreset={setFreeTimePreset}
      />
    </main>
  );
}
