export interface Team {
  name: string;
  shortName: string;
  logo: string; // Emoji or a simple character representation
  primaryColor: string;
  secondaryColor: string;
  type: 'international' | 'ipl' | 'psl';
  players: string[];
}

export interface Player {
  name: string;
  teamShortName: string;
  runs: number;
  balls: number;
  wickets: number;
  runsConceded: number;
  ballsBowled: number;
}

export enum GamePhase {
  SETUP = 'SETUP',
  START = 'START',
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
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  IMPOSSIBLE = 'Impossible',
}

export interface CommentaryMessage {
  author: 'ai' | 'system';
  text: string;
}

export interface LastOutcome {
  outcome: string;
  runs: number;
  isWicket: boolean;
}

export interface MatchSettings {
  maxOvers: number;
  target: number;
  maxWickets: number;
  difficulty: Difficulty;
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
  currentBatsmanIndex: number;
  currentBowlerIndex: number;
  matchSettings: MatchSettings;
}

export interface GeminiResponse {
  commentary: string;
  runs: number;
  isWicket: boolean;
  outcome: string;
}
