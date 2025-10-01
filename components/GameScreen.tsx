import React from 'react';
import { GameState, BattingAction } from '../types';
import Scoreboard from './Scoreboard';
import CommentaryFeed from './CommentaryFeed';
import ActionControls from './ActionControls';

interface GameScreenProps {
  gameState: GameState;
  onPlay: (action: BattingAction) => void;
  isLoading: boolean;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameState, onPlay, isLoading }) => {
  const currentBatsman = gameState.batsmen[gameState.currentBatsmanIndex] ?? null;
  const currentBowler = gameState.bowlers[gameState.currentBowlerIndex] ?? null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-4 bg-black/30 rounded-lg shadow-2xl border border-gray-700">
      <div className="lg:col-span-3">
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
            currentBatsman={currentBatsman}
            currentBowler={currentBowler}
        />
      </div>
      <div className="lg:col-span-2 h-96 lg:h-auto">
         <CommentaryFeed commentary={gameState.commentary} />
      </div>
      <div className="lg:col-span-1">
        <ActionControls onPlay={onPlay} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default GameScreen;