import React, { useState } from 'react';
import { Player, PlayerRole } from '../types';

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
            isSelected ? 'border-emerald-400 bg-emerald-900/50 scale-105 shadow-lg' : 'border-slate-700 bg-slate-800/70'
        } ${
            isDisabled && !isSelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-700/50 hover:border-slate-500'
        }`}
    >
        <p className="font-bold text-white text-base">{player.name}</p>
        <p className="text-xs text-slate-300">{player.role} - {player.teamShortName}</p>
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

    const battingRoles = [PlayerRole.BATSMAN, PlayerRole.WICKETKEEPER, PlayerRole.ALL_ROUNDER];
    const bowlingRoles = [PlayerRole.SEAMER, PlayerRole.SPINNER, PlayerRole.ALL_ROUNDER];

    const sortedPlayerRoster = [...playerRoster].sort((a, b) => {
        const aIsBatter = battingRoles.includes(a.role);
        const bIsBatter = battingRoles.includes(b.role);
        if (aIsBatter && !bIsBatter) return -1;
        if (!aIsBatter && bIsBatter) return 1;
        return 0;
    });

    const sortedOpponentRoster = [...opponentRoster].sort((a, b) => {
        const aIsBowler = bowlingRoles.includes(a.role);
        const bIsBowler = bowlingRoles.includes(b.role);
        if (aIsBowler && !bIsBowler) return -1;
        if (!aIsBowler && bIsBowler) return 1;
        return 0;
    });

    return (
        <div className="p-4 sm:p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-4xl mx-auto">
            <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-semibold mb-2">Choose Your Opening Lineup</h2>
                <p className="text-slate-400">Select two opening batsmen and one opening bowler.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Batsman Selection */}
                <div>
                    <h3 className="text-xl font-bold text-emerald-400 mb-3 text-center">Select Opening Batsmen ({selectedBatsmen.length}/2)</h3>
                    <div className="space-y-2 h-64 overflow-y-auto pr-2">
                        {sortedPlayerRoster.map(player => (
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
                        {sortedOpponentRoster.map(player => (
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
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
                >
                    Start Chase
                </button>
            </div>
        </div>
    );
};

export default OpeningPlayerSelectionScreen;