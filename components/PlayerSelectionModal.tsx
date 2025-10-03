import React from 'react';
import { Player } from '../types';

interface PlayerSelectionModalProps {
    title: string;
    players: Player[];
    onSelect: (player: Player) => void;
}

const PlayerSelectionModal: React.FC<PlayerSelectionModalProps> = ({ title, players, onSelect }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border-2 border-emerald-500 rounded-lg shadow-2xl p-6 w-full max-w-md text-center">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">{title}</h2>
                <p className="text-slate-300 mb-6">The match is paused. Make your selection to continue.</p>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                    {players.map(player => (
                        <button
                            key={player.name}
                            onClick={() => onSelect(player)}
                            className="w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center justify-between gap-4 bg-slate-800/80 hover:bg-emerald-700/50 border border-slate-700 hover:border-emerald-500"
                        >
                            <div>
                                <p className="font-bold text-white text-lg">{player.name}</p>
                                <p className="text-xs text-slate-400">{player.teamShortName}</p>
                            </div>
                             <span className="text-sm font-semibold text-slate-300 bg-slate-600 px-2 py-1 rounded">{player.role}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlayerSelectionModal;