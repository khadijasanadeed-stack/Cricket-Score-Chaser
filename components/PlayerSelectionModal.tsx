import React from 'react';
import { Player } from '../types';

interface PlayerSelectionModalProps {
    title: string;
    players: Player[];
    onSelect: (player: Player) => void;
}

const PlayerSelectionModal: React.FC<PlayerSelectionModalProps> = ({ title, players, onSelect }) => {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 border-2 border-green-500 rounded-lg shadow-2xl p-6 w-full max-w-md text-center">
                <h2 className="text-3xl font-bold text-green-400 mb-4">{title}</h2>
                <p className="text-gray-300 mb-6">The match is paused. Make your selection to continue.</p>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                    {players.map(player => (
                        <button
                            key={player.name}
                            onClick={() => onSelect(player)}
                            className="w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-4 bg-gray-700/80 hover:bg-green-700/50 border border-gray-600 hover:border-green-500"
                        >
                            <div>
                                <p className="font-bold text-white text-lg">{player.name}</p>
                                <p className="text-xs text-gray-400">{player.teamShortName}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlayerSelectionModal;
