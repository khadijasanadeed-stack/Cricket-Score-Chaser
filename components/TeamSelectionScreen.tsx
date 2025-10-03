import React, { useState, useEffect } from 'react';
import { Team } from '../types';
import { internationalTeams, iplTeams, pslTeams } from '../teams';
import { TeamLogo } from './TeamLogo';

interface TeamSelectionScreenProps {
    onMatchStart: (playerTeam: Team, opponentTeam: Team) => void;
    customTeams: Team[];
    onGoToCreateTeam: () => void;
    playerTeam: Team | null; // Receive currently selected player team
}

type TeamCategory = 'international' | 'ipl' | 'psl' | 'custom';

const TeamCard: React.FC<{ team: Team; onSelect: () => void; isSelected: boolean, isDisabled: boolean }> = ({ team, onSelect, isSelected, isDisabled }) => (
    <button
        onClick={onSelect}
        disabled={isDisabled}
        className={`p-3 w-full rounded-lg text-left transition-all duration-200 border-2 ${
            isSelected ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-yellow-400 border-transparent' : 'border-slate-700 bg-slate-800/70'
        } ${
            isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-700/50 hover:border-slate-500'
        }`}
    >
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                 <TeamLogo logo={team.logo} teamName={team.name} />
            </div>
            <div>
                <p className="font-bold text-white text-base">{team.name}</p>
                <p className="text-xs text-slate-300">{team.isCustom ? 'Custom Team' : team.shortName}</p>
            </div>
        </div>
    </button>
);

const TeamSelectionScreen: React.FC<TeamSelectionScreenProps> = ({ onMatchStart, customTeams, onGoToCreateTeam, playerTeam: initialPlayerTeam }) => {
    const [playerTeam, setPlayerTeam] = useState<Team | null>(initialPlayerTeam);
    const [opponentTeam, setOpponentTeam] = useState<Team | null>(null);
    const [activeTab, setActiveTab] = useState<TeamCategory>('international');
    
    useEffect(() => {
        // If a custom team was just created, it will be passed in as initialPlayerTeam
        // and we should switch to its tab if it's not a standard one.
        if(initialPlayerTeam?.isCustom) {
            setActiveTab('custom');
        }
    }, [initialPlayerTeam]);

    const teamData: Record<TeamCategory, Team[]> = {
        international: internationalTeams,
        ipl: iplTeams,
        psl: pslTeams,
        custom: customTeams,
    };

    const handleTeamSelect = (team: Team) => {
        if (!playerTeam) {
            setPlayerTeam(team);
        } else if (team.name !== playerTeam.name && !opponentTeam) {
            setOpponentTeam(team);
        }
    };

    const resetSelection = () => {
        setPlayerTeam(null);
        setOpponentTeam(null);
    };

    const isSelectionComplete = !!(playerTeam && opponentTeam);
    const selectionPrompt = !playerTeam ? "Select Your Team" : "Select Opponent's Team";

    return (
        <div className="p-4 sm:p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-4xl mx-auto">
            <div className="text-center mb-6">
                 <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-emerald-400">{isSelectionComplete ? "Match-Up Ready!" : selectionPrompt}</h2>
                 <p className="text-slate-400">Choose from International, IPL, PSL, or your own custom teams.</p>
            </div>

            <div className="flex justify-center border-b border-slate-600 mb-4">
                {(Object.keys(teamData) as TeamCategory[]).map(cat => (
                     <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 text-sm sm:text-base font-semibold uppercase transition-colors duration-200 ${
                            activeTab === cat ? 'border-b-2 border-emerald-400 text-emerald-400' : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6 h-64 overflow-y-auto pr-2">
                {activeTab === 'custom' && (
                    <div className="col-span-2 sm:col-span-3 md:col-span-4">
                        <button 
                            onClick={onGoToCreateTeam}
                            className="w-full p-3 rounded-lg text-center transition-all duration-200 border-2 border-dashed border-emerald-500 text-emerald-400 hover:bg-emerald-500/20 hover:text-white"
                        >
                            <span className="text-2xl font-bold">+</span>
                            <p className="font-semibold">Create New Team</p>
                        </button>
                    </div>
                )}
                {teamData[activeTab].map(team => (
                    <TeamCard
                        key={team.name}
                        team={team}
                        onSelect={() => handleTeamSelect(team)}
                        isSelected={playerTeam?.name === team.name || opponentTeam?.name === team.name}
                        isDisabled={(playerTeam?.name === team.name && !opponentTeam) || isSelectionComplete}
                    />
                ))}
                 {activeTab === 'custom' && customTeams.length === 0 && (
                     <p className="text-slate-500 col-span-full text-center italic mt-4">You haven't created any custom teams yet.</p>
                )}
            </div>

            <div className="mt-6 p-4 bg-slate-900/50 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-around items-center text-center">
                    <div className="w-full sm:w-2/5">
                        <p className="font-bold text-lg mb-2">YOUR TEAM</p>
                        {playerTeam ? (
                            <div className="flex items-center justify-center gap-3 p-2 rounded" style={{backgroundColor: playerTeam.primaryColor}}>
                                <div className="w-8 h-8"><TeamLogo logo={playerTeam.logo} teamName={playerTeam.name} /></div>
                                <span className="font-semibold text-black mix-blend-plus-lighter">{playerTeam.name}</span>
                            </div>
                        ) : <div className="p-2 bg-slate-700/50 rounded text-slate-400">Not Selected</div>}
                    </div>
                    <div className="text-2xl font-bold text-slate-400 my-2 sm:my-0">VS</div>
                    <div className="w-full sm:w-2/5">
                        <p className="font-bold text-lg mb-2">OPPONENT</p>
                        {opponentTeam ? (
                             <div className="flex items-center justify-center gap-3 p-2 rounded" style={{backgroundColor: opponentTeam.primaryColor}}>
                                <div className="w-8 h-8"><TeamLogo logo={opponentTeam.logo} teamName={opponentTeam.name} /></div>
                                <span className="font-semibold text-black mix-blend-plus-lighter">{opponentTeam.name}</span>
                            </div>
                        ) : <div className="p-2 bg-slate-700/50 rounded text-slate-400">Not Selected</div>}
                    </div>
                </div>
            </div>

            <div className="mt-6 flex justify-center items-center gap-4">
                 <button
                    onClick={resetSelection}
                    className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
                >
                    Reset
                </button>
                <button
                    onClick={() => onMatchStart(playerTeam!, opponentTeam!)}
                    disabled={!isSelectionComplete}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
                >
                    Start Match
                </button>
            </div>

        </div>
    );
};

export default TeamSelectionScreen;