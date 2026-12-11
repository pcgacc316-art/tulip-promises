export type Language = 'en' | 'bn' | 'banglish';

export type PlayableCharacter = 'itachi' | 'adiba';

export interface LocalizedText {
  en: string;
  bn: string;
  banglish: string;
}

export type TimeOfDayPreset = 'day' | 'sunset' | 'starlight';

export type CameraPreset =
  | 'meadow_wide'
  | 'side_by_side'
  | 'itachi_closeup'
  | 'adiba_closeup'
  | 'dock_sunset'
  | 'picnic_warm'
  | 'campfire_night'
  | 'starlight_climax'
  | 'happy_embrace'
  | 'free_follow';

export type EmoteType =
  | 'none'
  | 'wave'
  | 'blush'
  | 'offer_tulip'
  | 'nervous'
  | 'happy_hop'
  | 'shiver'
  | 'notice_turn'
  | 'tease_bonk'
  | 'embrace';

export type LookTarget = 'adiba' | 'itachi' | 'camera' | 'tulip' | 'fire' | 'sky' | 'water';

export interface ExploreObjective {
  id: string;
  x: number;
  z: number;
  radius: number;
  kind: 'tulips' | 'rabbit' | 'dock' | 'picnic' | 'campfire' | 'adiba';
  label: {
    itachi: LocalizedText;
    adiba: LocalizedText;
  };
  nextBeatId: string;
}

export interface StoryChoice {
  id: string;
  text: LocalizedText;
  warmthDelta: number;
  feelingsDelta: number;
  itachiEmote?: EmoteType;
  adibaEmote?: EmoteType;
  heartBurst?: boolean;
  nextBeatId: string;
}

export interface POVContent {
  speaker: 'itachi' | 'adiba' | 'thought' | 'narrator';
  text: LocalizedText;
  onuvuti?: LocalizedText; // Deep inner feeling / subtext
  choices?: StoryChoice[];
}

export interface StoryBeat {
  id: string;
  momentTitle: LocalizedText;
  timeLabel: LocalizedText;
  timePhase: number; // 0.0 (day) -> 0.5 (sunset) -> 1.0 (starlight)
  pov: {
    itachi: POVContent;
    adiba: POVContent;
  };
  camera: CameraPreset;
  itachiTarget?: [number, number];
  adibaTarget?: [number, number];
  itachiFace?: LookTarget;
  adibaFace?: LookTarget;
  itachiEmote?: EmoteType;
  adibaEmote?: EmoteType;
  heartBurst?: boolean;
  heldTulip?: boolean;
  vestGiven?: boolean;
  exploreObjective?: ExploreObjective;
  nextBeatId?: string;
  isEnding?: boolean;
}

export interface GameProgress {
  started: boolean;
  selectedCharacter: PlayableCharacter;
  language: Language;
  currentBeatId: string;
  warmth: number;
  feelings: number;
  tulipsCollected: number;
  epilogueUnlocked: boolean;
}

export interface VirtualControlState {
  fwd: number;
  right: number;
  jump: boolean;
  crouch: boolean;
}

