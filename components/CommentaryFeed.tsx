
import React, { useEffect, useRef } from 'react';
import { CommentaryMessage } from '../types';
import { SpeakerOnIcon, SpeakerOffIcon, SaveIcon, SoundOnIcon, SoundOffIcon } from './icons';

interface CommentaryFeedProps {
  commentary: CommentaryMessage[];
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
  onSaveGame: () => void;
  areSfxEnabled: boolean;
  onToggleSfx: () => void;
}

const CommentaryFeed: React.FC<CommentaryFeedProps> = ({ commentary, isVoiceEnabled, onToggleVoice, onSaveGame, areSfxEnabled, onToggleSfx }) => {
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [commentary]);

  return (
    <div className="bg-slate-900/70 rounded-lg p-4 h-full flex flex-col border border-slate-700 md:col-span-1">
      <div className="flex justify-between items-center mb-2 border-b-2 border-emerald-500 pb-2">
        <h2 className="text-xl font-bold text-emerald-400">Live Commentary</h2>
        <div className="flex items-center gap-2">
            <button
                onClick={onSaveGame}
                className="p-2 rounded-full transition-colors duration-200 hover:bg-slate-700"
                aria-label="Save current game"
            >
                <SaveIcon className="w-6 h-6 text-sky-400" />
            </button>
             <button
                onClick={onToggleSfx}
                className="p-2 rounded-full transition-colors duration-200 hover:bg-slate-700"
                aria-label={areSfxEnabled ? "Disable sound effects" : "Enable sound effects"}
            >
                {areSfxEnabled ? (
                    <SoundOnIcon className="w-6 h-6 text-emerald-400" />
                ) : (
                    <SoundOffIcon className="w-6 h-6 text-slate-400" />
                )}
            </button>
            <button
                onClick={onToggleVoice}
                className="p-2 rounded-full transition-colors duration-200 hover:bg-slate-700"
                aria-label={isVoiceEnabled ? "Disable voice commentary" : "Enable voice commentary"}
            >
                {isVoiceEnabled ? (
                    <SpeakerOnIcon className="w-6 h-6 text-emerald-400" />
                ) : (
                    <SpeakerOffIcon className="w-6 h-6 text-slate-400" />
                )}
            </button>
        </div>
      </div>
      <div ref={feedRef} className="flex-grow overflow-y-auto pr-2">
        {commentary.map((msg, index) => (
          <div key={index} className={`mb-3 p-3 rounded-lg ${
            msg.author === 'ai' ? 'bg-slate-800 text-slate-200' : 'bg-green-900/50 text-green-300 italic'
          }`}>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentaryFeed;
