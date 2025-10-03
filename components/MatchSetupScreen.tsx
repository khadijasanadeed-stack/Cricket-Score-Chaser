
import React, { useState } from 'react';
import { MatchSettings, Difficulty, CommentaryLanguage } from '../types';
import { DEFAULT_DIFFICULTY, DEFAULT_COMMENTARY_LANGUAGE, DEFAULT_OVERS, DEFAULT_TARGET_RUNS, DEFAULT_WICKETS } from '../constants';

interface MatchSetupScreenProps {
  onSetupComplete: (settings: Omit<MatchSettings, 'pitchCondition'>) => void;
  onLoadGame: () => void;
  hasSavedGames: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string | null;
  onVoiceChange: (uri: string) => void;
  notification: { message: string; type: 'success' | 'error' } | null;
}

// Reusable component for number inputs with increment/decrement arrows
const NumberInputWithArrows: React.FC<{
    id: string;
    label: string;
    value: number | '';
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onIncrement: () => void;
    onDecrement: () => void;
    labelColorClass: string;
    ringColorClass: string;
}> = ({ id, label, value, onChange, onIncrement, onDecrement, labelColorClass, ringColorClass }) => {
    return (
        <div>
            <label htmlFor={id} className={`block text-lg font-semibold ${labelColorClass} mb-2`}>
                {label}
            </label>
            <div className="relative">
                <input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    id={id}
                    value={value}
                    onChange={onChange}
                    placeholder="e.g. 20"
                    className={`w-full bg-slate-800 text-white text-center text-xl p-3 pr-10 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 ${ringColorClass}`}
                />
                <div className="absolute right-0 top-0 bottom-0 flex flex-col items-stretch">
                    <button type="button" tabIndex={-1} onClick={onIncrement} className="w-10 h-1/2 text-slate-400 hover:text-white flex items-center justify-center rounded-tr-lg hover:bg-slate-700" aria-label={`Increase ${label}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" /></svg>
                    </button>
                    <button type="button" tabIndex={-1} onClick={onDecrement} className="w-10 h-1/2 text-slate-400 hover:text-white flex items-center justify-center rounded-br-lg hover:bg-slate-700" aria-label={`Decrease ${label}`}>
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

const PercentageInput: React.FC<{
    id: string;
    label: string;
    value: number | '';
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    labelColorClass: string;
    ringColorClass: string;
}> = ({ id, label, value, onChange, labelColorClass, ringColorClass }) => (
    <div>
        <label htmlFor={id} className={`block text-sm font-semibold ${labelColorClass} mb-1 text-center`}>
            {label}
        </label>
        <div className="relative">
            <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                id={id}
                value={value}
                onChange={onChange}
                placeholder="0"
                maxLength={3}
                className={`w-full bg-slate-700 text-white text-center text-lg p-2 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 ${ringColorClass}`}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
        </div>
    </div>
);


const DifficultyButton: React.FC<{
  level: Difficulty;
  current: Difficulty;
  onClick: (level: Difficulty) => void;
}> = ({ level, current, onClick }) => {
  const isActive = level === current;
  const sizeClass = level === Difficulty.IMPOSSIBLE ? 'text-xs px-1' : '';
  const baseClasses = `w-full p-3 font-semibold rounded-lg transition-all duration-200 border-2 ${sizeClass}`;
  const colorClasses = {
    [Difficulty.EASY]: `border-green-500 ${isActive ? 'bg-green-500 text-white' : 'text-green-400 hover:bg-green-500/20'}`,
    [Difficulty.MEDIUM]: `border-yellow-500 ${isActive ? 'bg-yellow-500 text-white' : 'text-yellow-400 hover:bg-yellow-500/20'}`,
    [Difficulty.HARD]: `border-red-500 ${isActive ? 'bg-red-500 text-white' : 'text-red-400 hover:bg-red-500/20'}`,
    [Difficulty.IMPOSSIBLE]: `border-purple-500 ${isActive ? 'bg-purple-500 text-white' : 'text-purple-400 hover:bg-purple-500/20'}`,
    [Difficulty.CUSTOM]: `border-cyan-500 ${isActive ? 'bg-cyan-500 text-white' : 'text-cyan-400 hover:bg-cyan-500/20'}`,
  };
  return (
    <button type="button" onClick={() => onClick(level)} className={`${baseClasses} ${colorClasses[level]}`}>
      {level}
    </button>
  );
};

const LanguageButton: React.FC<{
  language: CommentaryLanguage;
  current: CommentaryLanguage;
  onClick: (language: CommentaryLanguage) => void;
}> = ({ language, current, onClick }) => {
  const isActive = language === current;
  return (
    <button type="button" onClick={() => onClick(language)} className={`w-full p-3 font-semibold rounded-lg transition-all duration-200 border-2 ${
      isActive
        ? 'bg-sky-500 border-sky-500 text-white'
        : 'border-sky-500 text-sky-400 hover:bg-sky-500/20'
    }`}>
      {language}
    </button>
  );
};


const MatchSetupScreen: React.FC<MatchSetupScreenProps> = ({ onSetupComplete, onLoadGame, hasSavedGames, voices, selectedVoiceURI, onVoiceChange, notification }) => {
  // Allow empty string for user input flexibility
  const [overs, setOvers] = useState<number | ''>('');
  const [target, setTarget] = useState<number | ''>('');
  const [wickets, setWickets] = useState<number | ''>('');
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY);
  const [commentaryLanguage, setCommentaryLanguage] = useState<CommentaryLanguage>(DEFAULT_COMMENTARY_LANGUAGE);
  const [wicketChance, setWicketChance] = useState<number | ''>('');
  const [boundaryChance, setBoundaryChance] = useState<number | ''>('');
  const [dotBallChance, setDotBallChance] = useState<number | ''>('');

  const handleNumberChange = (setter: React.Dispatch<React.SetStateAction<number | ''>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      setter('');
    } else {
      const num = parseInt(val, 10);
      if (!isNaN(num) && num >= 0) { // Allow 0 while typing, validation will catch it
        setter(num);
      }
    }
  };
  
  const handlePercentageChange = (setter: React.Dispatch<React.SetStateAction<number | ''>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      setter('');
    } else {
      const num = parseInt(val, 10);
      if (!isNaN(num) && num >= 0 && num <= 100) {
        setter(num);
      }
    }
  };

  const handleIncrement = (value: number | '', setter: React.Dispatch<React.SetStateAction<number | ''>>) => {
      const current = typeof value === 'number' ? value : 0;
      setter(current + 1);
  };

  const handleDecrement = (value: number | '', setter: React.Dispatch<React.SetStateAction<number | ''>>) => {
      const current = typeof value === 'number' ? value : 0;
      setter(Math.max(1, current - 1)); // Enforce a minimum of 1
  };

  const isFormValid = typeof overs === 'number' && overs > 0 &&
                      typeof wickets === 'number' && wickets > 0 &&
                      typeof target === 'number' && target > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
        const settings: Omit<MatchSettings, 'pitchCondition'> = {
          maxOvers: overs as number,
          target: target as number,
          maxWickets: wickets as number,
          difficulty: difficulty,
          commentaryLanguage: commentaryLanguage,
        };
        if (difficulty === Difficulty.CUSTOM) {
          settings.customDifficultySettings = {
            wicketChance: Number(wicketChance || 0),
            boundaryChance: Number(boundaryChance || 0),
            dotBallChance: Number(dotBallChance || 0),
          };
        }
        onSetupComplete(settings);
    }
  };

  const handleQuickStart = () => {
    // Generate random values for a varied quick start experience
    const randomOvers = Math.floor(Math.random() * 16) + 5; // 5 to 20 overs
    const randomRunRate = Math.floor(Math.random() * 6) + 7; // 7 to 12 runs per over
    const randomTarget = randomOvers * randomRunRate + Math.floor(Math.random() * 5); // Base target + a little extra

    const settings: Omit<MatchSettings, 'pitchCondition'> = {
      maxOvers: randomOvers,
      target: randomTarget,
      maxWickets: DEFAULT_WICKETS,
      difficulty: difficulty,
      commentaryLanguage: commentaryLanguage,
    };
     if (difficulty === Difficulty.CUSTOM) {
        settings.customDifficultySettings = {
            wicketChance: Number(wicketChance || 20),
            boundaryChance: Number(boundaryChance || 40),
            dotBallChance: Number(dotBallChance || 30),
        };
    }
    onSetupComplete(settings);
  };

  const handleTestVoice = () => {
    if (!selectedVoiceURI || voices.length === 0) return;

    const synth = window.speechSynthesis;
    synth.cancel(); // Stop any previous test

    const utterance = new SpeechSynthesisUtterance("He's hit that for six! It's a magnificent strike!");
    const selectedVoice = voices.find(v => v.voiceURI === selectedVoiceURI);
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }
    utterance.rate = 1.05;
    synth.speak(utterance);
  };

  return (
    <div className="relative p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-lg mx-auto text-center">
      {notification && (
        <div className={`absolute top-4 left-1/2 -translate-x-1/2 w-11/12 text-white py-2 px-4 rounded-lg shadow-lg z-50 ${
            notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`}>
            {notification.message}
        </div>
      )}
      <h2 className="text-3xl font-bold mb-4 text-emerald-400">Match Setup</h2>
      <p className="text-slate-400 mb-8">Customize the challenge or load a saved game.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NumberInputWithArrows
                id="overs"
                label="Overs"
                value={overs}
                onChange={handleNumberChange(setOvers)}
                onIncrement={() => handleIncrement(overs, setOvers)}
                onDecrement={() => handleDecrement(overs, setOvers)}
                labelColorClass="text-emerald-400"
                ringColorClass="focus:ring-emerald-500"
            />
            <NumberInputWithArrows
                id="wickets"
                label="Wickets"
                value={wickets}
                onChange={handleNumberChange(setWickets)}
                onIncrement={() => handleIncrement(wickets, setWickets)}
                onDecrement={() => handleDecrement(wickets, setWickets)}
                labelColorClass="text-red-400"
                ringColorClass="focus:ring-red-500"
            />
        </div>
        
        <NumberInputWithArrows
            id="target"
            label="Target to Chase"
            value={target}
            onChange={handleNumberChange(setTarget)}
            onIncrement={() => handleIncrement(target, setTarget)}
            onDecrement={() => handleDecrement(target, setTarget)}
            labelColorClass="text-yellow-400"
            ringColorClass="focus:ring-yellow-500"
        />
        
        <div>
            <label className="block text-lg font-semibold text-purple-400 mb-2">
                Difficulty
            </label>
            <div className="grid grid-cols-5 gap-2">
                <DifficultyButton level={Difficulty.EASY} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.MEDIUM} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.HARD} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.IMPOSSIBLE} current={difficulty} onClick={setDifficulty} />
                <DifficultyButton level={Difficulty.CUSTOM} current={difficulty} onClick={setDifficulty} />
            </div>
        </div>

        {difficulty === Difficulty.CUSTOM && (
             <div className="p-3 bg-slate-800/50 rounded-lg border border-cyan-500/50">
                <label className="block text-lg font-semibold text-cyan-400 mb-2">
                    Custom Probabilities
                </label>
                <div className="grid grid-cols-3 gap-3">
                    <PercentageInput 
                        id="wicketChance"
                        label="Wickets"
                        value={wicketChance}
                        onChange={handlePercentageChange(setWicketChance)}
                        labelColorClass="text-red-400"
                        ringColorClass="focus:ring-red-500"
                    />
                     <PercentageInput 
                        id="boundaryChance"
                        label="Boundaries/Runs"
                        value={boundaryChance}
                        onChange={handlePercentageChange(setBoundaryChance)}
                        labelColorClass="text-green-400"
                        ringColorClass="focus:ring-green-500"
                    />
                     <PercentageInput 
                        id="dotBallChance"
                        label="Dots"
                        value={dotBallChance}
                        onChange={handlePercentageChange(setDotBallChance)}
                        labelColorClass="text-slate-400"
                        ringColorClass="focus:ring-slate-500"
                    />
                </div>
            </div>
        )}

        <div>
            <label className="block text-lg font-semibold text-sky-400 mb-2">
                Commentary Language
            </label>
            <div className="grid grid-cols-2 gap-3">
                <LanguageButton language={CommentaryLanguage.ENGLISH} current={commentaryLanguage} onClick={setCommentaryLanguage} />
                <LanguageButton language={CommentaryLanguage.HINDI_URDU} current={commentaryLanguage} onClick={setCommentaryLanguage} />
            </div>
        </div>

        <div>
            <label className="block text-lg font-semibold text-cyan-400 mb-2">
                Commentary Voice
            </label>
            {voices.length > 0 ? (
                <div className="flex items-center gap-3">
                    <select
                        id="voice-select"
                        value={selectedVoiceURI || ''}
                        onChange={(e) => onVoiceChange(e.target.value)}
                        className="flex-grow bg-slate-800 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                        {voices.map(voice => (
                            <option key={voice.voiceURI} value={voice.voiceURI}>
                                {voice.name} ({voice.lang})
                            </option>
                        ))}
                    </select>
                    <button
                        type="button"
                        onClick={handleTestVoice}
                        className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-5 rounded-lg transition-transform transform hover:scale-105"
                        aria-label="Test selected voice"
                    >
                        Test
                    </button>
                </div>
            ) : (
                <p className="text-slate-400 italic">Loading voices... (Or browser not supported)</p>
            )}
        </div>

        <div className="pt-4 space-y-4 border-t border-slate-600">
            <button
                type="button"
                onClick={handleQuickStart}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
            >
                Quick Start
            </button>
             <button
                type="button"
                onClick={onLoadGame}
                disabled={!hasSavedGames}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 disabled:bg-slate-500 disabled:cursor-not-allowed disabled:scale-100"
            >
                Load Saved Game
            </button>
            <button
              type="submit"
              disabled={!isFormValid}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
            >
              Start Custom Game
            </button>
        </div>
      </form>
    </div>
  );
};

export default MatchSetupScreen;