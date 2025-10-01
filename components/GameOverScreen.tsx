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
    <div className={`text-center p-8 bg-black/60 rounded-lg border-2 ${isWin ? 'border-green-500' : 'border-red-500'}`}>
      <h2 className={`text-5xl font-bold mb-4 ${isWin ? 'text-green-400' : 'text-red-500'}`}>
        {isWin ? `${teamName} Won!` : `${teamName} Lost`}
      </h2>
      <p className="text-xl text-gray-200 mb-2">
        {isWin ? `Congratulations! You successfully chased the target of ${target} runs.` : `Tough luck! You couldn't chase the target of ${target} runs.`}
      </p>
      <p className="text-2xl font-semibold text-white mb-6">
        Final Score: <span className="text-yellow-400">{score}</span>
      </p>
      <button
        onClick={onPlayAgain}
        className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;
