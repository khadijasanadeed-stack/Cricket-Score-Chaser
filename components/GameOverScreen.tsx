import React from 'react';
import { Team } from '../types';

interface GameOverScreenProps {
  result: 'win' | 'loss';
  score: number;
  target: number;
  onPlayAgain: () => void;
  playerTeam: Team | null;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ result, score, target, onPlayAgain, playerTeam }) => {
  const isWin = result === 'win';
  const teamName = playerTeam?.name ?? "You";
  
  return (
    <div className={`text-center p-8 rounded-lg border-2 ${
        isWin 
        ? 'border-green-500 bg-gradient-to-br from-green-900/50 to-slate-950/50' 
        : 'border-red-500 bg-gradient-to-br from-red-900/50 to-slate-950/50'
    }`}>
      <h2 className={`text-6xl font-black mb-4 tracking-tighter ${isWin ? 'text-green-400' : 'text-red-400'}`}>
        {isWin ? `${teamName} Won!` : `${teamName} Lost`}
      </h2>
      <p className="text-xl text-slate-200 mb-2">
        {isWin ? `Congratulations! You successfully chased the target of ${target} runs.` : `Tough luck! You couldn't chase the target of ${target} runs.`}
      </p>
      <p className="text-2xl font-semibold text-white mb-6">
        Final Score: <span className="text-yellow-400 font-bold">{score}</span>
      </p>
      <button
        onClick={onPlayAgain}
        className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;