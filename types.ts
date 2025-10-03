export interface Team {
  name: string;
  shortName: string;
  logo: string; // Emoji or a simple character representation
  primaryColor: string;
  secondaryColor: string;
  type: 'international' | 'ipl' | 'psl';
  players: { name: string; role: PlayerRole }[];
  isCustom?: boolean;
}

export enum PlayerRole {
  BATSMAN = 'Batsman',
  SEAMER = 'Seamer',
  SPINNER = 'Spinner',
  ALL_ROUNDER = 'All-rounder',
  WICKETKEEPER = 'Wicketkeeper',
}

export interface Player {
  name: string;
  role: PlayerRole;
  teamShortName: string;
  runs: number;
  balls: number;
  wickets: number;
  runsConceded: number;
  ballsBowled: number;
  momentum: number; // 0-100, starts at 50
}

export enum GamePhase {
  SETUP = 'SETUP',
  LOADING_GAME = 'LOADING_GAME',
  SAVING_GAME = 'SAVING_GAME',
  START = 'START',
  CREATE_TEAM = 'CREATE_TEAM',
  SELECT_OPENERS = 'SELECT_OPENERS',
  PLAYING = 'PLAYING',
  AWAITING_NEXT_BATSMAN = 'AWAITING_NEXT_BATSMAN',
  AWAITING_NEXT_BOWLER = 'AWAITING_NEXT_BOWLER',
  END = 'END',
}

export enum BattingAction {
  DEFENSIVE = 'DEFENSIVE',
  NORMAL = 'NORMAL',
  AGGRESSIVE = 'AGGRESSIVE',
  LOFTED = 'LOFTED',
  UPPER_CUT = 'UPPER_CUT',
  SWEEP = 'SWEEP',
  COVER_DRIVE = 'COVER_DRIVE',
  PULL_SHOT = 'PULL_SHOT',
  SCOOP = 'SCOOP',
  STRAIGHT_DRIVE = 'STRAIGHT_DRIVE',
  FLICK = 'FLICK',
  LATE_CUT = 'LATE_CUT',
  REVERSE_SWEEP = 'REVERSE_SWEEP',
  SLOG_SWEEP = 'SLOG_SWEEP',
  HELICOPTER_SHOT = 'HELICOPTER_SHOT',
  ON_DRIVE = 'ON_DRIVE',
  SQUARE_CUT = 'SQUARE_CUT',
  HOOK_SHOT = 'HOOK_SHOT',
  SWITCH_HIT = 'SWITCH_HIT',
  BACKFOOT_PUNCH = 'BACKFOOT_PUNCH',
  NURDLE = 'NURDLE',
  LEG_GLANCE = 'LEG_GLANCE',
  PADDLE_SWEEP = 'PADDLE_SWEEP',
  RAMP_SHOT = 'RAMP_SHOT',
  DILSCOOP = 'DILSCOOP',
  GUIDE_TO_THIRD_MAN = 'GUIDE_TO_THIRD_MAN',
  STEP_OUT_AND_DRIVE = 'STEP_OUT_AND_DRIVE',
  DEFENSIVE_PROD = 'DEFENSIVE_PROD',
  POWER_PLAY = 'POWER_PLAY',
  TAP_AND_RUN = 'TAP_AND_RUN',
  YORKER_DEFENSE = 'YORKER_DEFENSE',
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  IMPOSSIBLE = 'Impossible',
  CUSTOM = 'Custom',
}

export enum CommentaryLanguage {
  ENGLISH = 'English',
  HINDI_URDU = 'Hindi/Urdu',
}

export enum PitchCondition {
  GREEN = 'Green (Seam friendly)',
  DUSTY = 'Dusty (Spin friendly)',
  FLAT = 'Flat (Batting paradise)',
  NORMAL = 'Normal (Balanced)',
}

export enum FieldingPosition {
    SLIP = 'Slip',
    GULLY = 'Gully',
    POINT = 'Point',
    COVER_POINT = 'Cover Point',
    COVER = 'Cover',
    EXTRA_COVER = 'Extra Cover',
    MID_OFF = 'Mid Off',
    LONG_OFF = 'Long Off',
    LONG_ON = 'Long On',
    MID_ON = 'Mid On',
    MIDWICKET = 'Midwicket',
    DEEP_MIDWICKET = 'Deep Midwicket',
    SQUARE_LEG = 'Square Leg',
    DEEP_SQUARE_LEG = 'Deep Square Leg',
    FINE_LEG = 'Fine Leg',
    DEEP_FINE_LEG = 'Deep Fine Leg',
    THIRD_MAN = 'Third Man',
}

export interface CommentaryMessage {
  author: 'ai' | 'system';
  text: string;
}

export interface LastOutcome {
  outcome: string; // e.g., "SIX!", "WIDE", "1 LEG BYE"
  runs: number; // Runs scored by the batsman from the bat
  extras: number; // Runs from wides, no-balls, byes, leg-byes
  isWicket: boolean;
}

export interface CustomDifficultySettings {
  wicketChance: number; // 0-100
  boundaryChance: number; // 0-100
  dotBallChance: number; // 0-100
}

export interface MatchSettings {
  maxOvers: number;
  target: number;
  maxWickets: number;
  difficulty: Difficulty;
  commentaryLanguage: CommentaryLanguage;
  pitchCondition: PitchCondition;
  customDifficultySettings?: CustomDifficultySettings;
}

export interface GameState {
  phase: GamePhase;
  score: number;
  wickets: number;
  balls: number;
  target: number;
  maxBalls: number;
  commentary: CommentaryMessage[];
  lastOutcome: LastOutcome | null;
  gameResult?: 'win' | 'loss' | null;
  playerTeam: Team | null;
  opponentTeam: Team | null;
  playerRoster: Player[];
  opponentRoster: Player[];
  batsmen: Player[];
  bowlers: Player[];
  strikerIndex: number;
  nonStrikerIndex: number;
  currentBowlerIndex: number;
  matchSettings: MatchSettings;
  fieldingSetup: FieldingPosition[];
}

export type CommentaryEvent =
    | 'DROPPED_CATCH'
    | 'CLOSE_RUNOUT'
    | 'MILESTONE_50'
    | 'MILESTONE_100'
    | 'CONSECUTIVE_BOUNDARY'
    | 'BOWLER_DOMINANCE'
    | 'BATSMAN_DOMINANCE';

export interface GeminiResponse {
  commentary: string;
  outcome: string; // e.g., "SIX!", "WIDE", "2 LEG BYES"
  runs: number; // Runs scored by the batsman from the bat
  extras: number; // Runs from wides, no-balls, byes, leg-byes
  extraType: 'NONE' | 'WIDE' | 'NO_BALL' | 'BYE' | 'LEG_BYE';
  isWicket: boolean;
  isLegalDelivery: boolean; // false for Wides and No Balls
  event?: CommentaryEvent | null;
}


export interface SavedGame {
  id: string;
  name: string;
  timestamp: number;
  summary: string; // e.g., "IND 125/2 vs AUS"
  gameState: GameState;
}

export enum BowlerMood {
  NEUTRAL = 'NEUTRAL',
  ON_FIRE = 'ON_FIRE',
  EXPENSIVE = 'EXPENSIVE',
  ECONOMICAL = 'ECONOMICAL',
}

// Fix: Added the missing 'AIAssistantResponse' type for AI fielding suggestions.
export interface AIAssistantResponse {
  suggestedPositions: FieldingPosition[];
  reasoning: string;
}

export interface AIBattingAssistantResponse {
  suggestedShot: BattingAction;
  reasoning: string;
}