
import React, { useEffect } from 'react';
import { GameState, BattingAction, Player } from '../types';
import Scoreboard from './Scoreboard';
import CommentaryFeed from './CommentaryFeed';
import ActionControls from './ActionControls';
import { playSound } from '../services/soundService';

interface GameScreenProps {
  gameState: GameState;
  onPlay: (action: BattingAction) => void;
  isLoading: boolean;
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
  areSfxEnabled: boolean;
  onToggleSfx: () => void;
  striker: Player | null;
  nonStriker: Player | null;
  currentBowler: Player | null;
  onSaveGame: () => void;
  notification: { message: string; type: 'success' | 'error' } | null;
  isPowerPlayAvailable: boolean;
}

export const GameScreen: React.FC<GameScreenProps> = ({ gameState, onPlay, isLoading, isVoiceEnabled, onToggleVoice, areSfxEnabled, onToggleSfx, striker, nonStriker, currentBowler, onSaveGame, notification, isPowerPlayAvailable }) => {
  useEffect(() => {
    if (!gameState.lastOutcome || !areSfxEnabled) return;

    const { runs, isWicket } = gameState.lastOutcome;

    playSound('batHit');

    // Delay outcome sounds slightly for realism
    setTimeout(() => {
      if (isWicket) {
        playSound('wicket');
      } else if (runs === 6 || runs === 4) {
        playSound('cheer');
      } else if (runs > 0 && runs < 4) {
        playSound('single');
      } else if (runs === 0) {
        playSound('dotBall');
      }
    }, 150);

  }, [gameState.lastOutcome, areSfxEnabled]);
  
  return (
    <div className="relative space-y-4 p-4 bg-slate-950/50 rounded-2xl shadow-2xl border border-slate-800 backdrop-blur-lg">
       {notification && (
        <div className={`absolute top-4 right-4 text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-pulse ${
            notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`}>
            {notification.message}
        </div>
      )}

      <div>
        <Scoreboard 
            score={gameState.score}
            wickets={gameState.wickets}
            balls={gameState.balls}
            target={gameState.target}
            maxBalls={gameState.maxBalls}
            maxWickets={gameState.matchSettings.maxWickets}
            lastOutcome={gameState.lastOutcome}
            playerTeam={gameState.playerTeam}
            opponentTeam={gameState.opponentTeam}
            striker={striker}
            nonStriker={nonStriker}
            currentBowler={currentBowler}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ActionControls 
          onPlay={onPlay} 
          isLoading={isLoading} 
          isPowerPlayAvailable={isPowerPlayAvailable} 
          gameState={gameState}
          striker={striker}
          currentBowler={currentBowler}
        />
        <CommentaryFeed 
          commentary={gameState.commentary} 
          isVoiceEnabled={isVoiceEnabled}
          onToggleVoice={onToggleVoice}
          onSaveGame={onSaveGame}
          areSfxEnabled={areSfxEnabled}
          onToggleSfx={onToggleSfx}
        />
      </div>
    </div>
  );
};
