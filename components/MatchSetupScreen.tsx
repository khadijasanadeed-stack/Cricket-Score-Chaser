import React, { useState } from 'react';
import { MatchSettings, Difficulty } from '../types';
import { DEFAULT_OVERS, DEFAULT_TARGET_RUNS, DEFAULT_WICKETS, DEFAULT_DIFFICULTY } from '../constants';

interface MatchSetupScreenProps {
  onSetupComplete: (settings: MatchSettings) => void;
}

const DifficultyButton: React.FC<{
  level: Difficulty;
  current: Difficulty;
  onClick: (level: Difficulty) => void;
}> = ({ level, current, onClick }) => {
  const isActive = level === current;
  const baseClasses = "w-full p-3 font-semibold rounded-lg transition-all duration-200 border-2";
  const colorClasses = {
    [Difficulty.EASY]: `border-green-500 ${isActive ? 'bg-green-500 text-white' : 'text-green-400 hover:bg-green-500/20'}`,
    [Difficulty.MEDIUM]: `border-yellow-500 ${isActive ? 'bg-yellow-500 text-white' : 'text-yellow-400 hover:bg-yellow-500/20'}`,
    [Difficulty.HARD]: `border-red-500 ${isActive ? 'bg-red-500 text-white' : 'text-red-400 hover:bg-red-500/20'}`,
    [Difficulty.IMPOSSIBLE]: `border-purple-500 ${isActive ? 'bg-purple-500 text-white' : 'text-purple-400 hover:bg-purple-500/20'}`,
  };
  return (
    <button onClick={() => onClick(level)} className={`${baseClasses} ${colorClasses[level]}`}>
      {level}
    </button>
  );
};


const MatchSetupScreen: React.FC<MatchSetupScreenProps> = ({ onSetupComplete }) => {
  const [overs, setOvers] = useState(DEFAULT_OVERS);
  const [target, setTarget] = useState(DEFAULT_TARGET_RUNS);
  const [wickets, setWickets] = useState(DEFAULT_WICKETS);
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSetupComplete({
      maxOvers: overs,
      target: target,
      maxWickets: wickets,
      difficulty: difficulty,
    });
  };

  return (
    <div className="p-8 bg-black/50 rounded-lg max-w-lg mx-auto text-center border border-gray-700">
      <h2 className="text-3xl font-bold mb-4">Match Setup</h2>
      <p className="text-gray-400 mb-8">Customize the challenge before you head to the pitch.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="overs" className="block text-lg font-semibold text-green-400 mb-2">
                Overs
              </label>
              <input
                type="number"
                id="overs"
                value={overs}
                onChange={(e) => setOvers(Math.max(1, parseInt(e.target.value, 10)) || 1)}
                min="1"
                max="50"
                className="w-full bg-gray-700 text-white text-center text-xl p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label htmlFor="wickets" className="block text-lg font-semibold text-red-400 mb-2">
                Wickets
              </label>
              <input
                type="number"
                id="wickets"
                value={wickets}
                onChange={(e) => setWickets(Math.max(1, parseInt(e.target.value, 10)) || 1)}
                min="1"
                max="10"
                className="w-full bg-gray-700 text-white text-center text-xl p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
        </div>
        
        <div>
          <label htmlFor="target" className="block text-lg font-semibold text-yellow-400 mb-2">
            Target to Chase
          </label>
          <input
            type="number"
            id="target"
            value={target}
            onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value, 10)) || 1)}
            min="1"
            className="w-full bg-gray-700 text-white text-center text-xl p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>
        
        <div>
            <label className="block text-lg font-semibold text-purple-400 mb-2">
                Difficulty
            </label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <DifficultyButton level={Difficulty.EASY} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.MEDIUM} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.HARD} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.IMPOSSIBLE} current={difficulty} onClick={setDifficulty} />
            </div>
        </div>


        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 mt-4"
        >
          Continue to Team Selection
        </button>
      </form>
    </div>
  );
};

export default MatchSetupScreen;
