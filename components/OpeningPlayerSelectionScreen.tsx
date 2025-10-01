import React, { useState } from 'react';
import { Player } from '../types';

interface OpeningPlayerSelectionScreenProps {
  playerRoster: Player[];
  opponentRoster: Player[];
  onOpenersSelected: (openingBatsmen: [Player, Player], openingBowler: Player) => void;
}

const PlayerCard: React.FC<{ player: Player; onSelect: () => void; isSelected: boolean; isDisabled: boolean; }> = ({ player, onSelect, isSelected, isDisabled }) => (
    <button
        onClick={onSelect}
        disabled={isDisabled}
        className={`p-3 w-full rounded-lg text-left transition-all duration-200 border-2 ${
            isSelected ? 'border-green-400 bg-green-900/50 scale-105 shadow-lg' : 'border-gray-700 bg-gray-800/70'
        } ${
            isDisabled && !isSelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700/50 hover:border-gray-500'
        }`}
    >
        <p className="font-bold text-white text-base">{player.name}</p>
        <p className="text-xs text-gray-300">{player.teamShortName}</p>
    </button>
);

const OpeningPlayerSelectionScreen: React.FC<OpeningPlayerSelectionScreenProps> = ({ playerRoster, opponentRoster, onOpenersSelected }) => {
    const [selectedBatsmen, setSelectedBatsmen] = useState<Player[]>([]);
    const [selectedBowler, setSelectedBowler] = useState<Player | null>(null);

    const handleBatsmanSelect = (player: Player) => {
        setSelectedBatsmen(prev => {
            if (prev.find(p => p.name === player.name)) {
                return prev.filter(p => p.name !== player.name);
            }
            if (prev.length < 2) {
                return [...prev, player];
            }
            return prev;
        });
    };

    const handleBowlerSelect = (player: Player) => {
        setSelectedBowler(prev => (prev?.name === player.name ? null : player));
    };

    const isReady = selectedBatsmen.length === 2 && selectedBowler !== null;

    return (
        <div className="p-4 sm:p-8 bg-black/50 rounded-lg max-w-4xl mx-auto">
            <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold mb-2">Choose Your Opening Lineup</h2>
                <p className="text-gray-400">Select two opening batsmen and one opening bowler.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Batsman Selection */}
                <div>
                    <h3 className="text-xl font-bold text-green-400 mb-3 text-center">Select Opening Batsmen ({selectedBatsmen.length}/2)</h3>
                    <div className="space-y-2 h-64 overflow-y-auto pr-2">
                        {playerRoster.map(player => (
                            <PlayerCard
                                key={player.name}
                                player={player}
                                onSelect={() => handleBatsmanSelect(player)}
                                isSelected={!!selectedBatsmen.find(p => p.name === player.name)}
                                isDisabled={selectedBatsmen.length >= 2 && !selectedBatsmen.find(p => p.name === player.name)}
                            />
                        ))}
                    </div>
                </div>

                {/* Bowler Selection */}
                <div>
                    <h3 className="text-xl font-bold text-red-400 mb-3 text-center">Select Opening Bowler ({selectedBowler ? 1 : 0}/1)</h3>
                    <div className="space-y-2 h-64 overflow-y-auto pr-2">
                        {opponentRoster.map(player => (
                             <PlayerCard
                                key={player.name}
                                player={player}
                                onSelect={() => handleBowlerSelect(player)}
                                isSelected={selectedBowler?.name === player.name}
                                isDisabled={selectedBowler !== null && selectedBowler.name !== player.name}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-center">
                <button
                    onClick={() => onOpenersSelected(selectedBatsmen as [Player, Player], selectedBowler!)}
                    disabled={!isReady}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                >
                    Start Chase
                </button>
            </div>
        </div>
    );
};

export default OpeningPlayerSelectionScreen;
