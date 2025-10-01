import React, { useState } from 'react';
import { Team } from '../types';
import { internationalTeams, iplTeams, pslTeams } from '../teams';
import { TeamLogo } from './TeamLogo';

interface TeamSelectionScreenProps {
    onMatchStart: (playerTeam: Team, opponentTeam: Team) => void;
}

type TeamCategory = 'international' | 'ipl' | 'psl';

const teamData: Record<TeamCategory, Team[]> = {
    international: internationalTeams,
    ipl: iplTeams,
    psl: pslTeams,
};

const TeamCard: React.FC<{ team: Team; onSelect: () => void; isSelected: boolean, isDisabled: boolean }> = ({ team, onSelect, isSelected, isDisabled }) => (
    <button
        onClick={onSelect}
        disabled={isDisabled}
        className={`p-3 w-full rounded-lg text-left transition-all duration-200 border-2 ${
            isSelected ? 'border-yellow-400 scale-105 shadow-lg' : 'border-gray-700'
        } ${
            isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700/50 hover:border-gray-500'
        }`}
        style={{ backgroundColor: isSelected ? team.primaryColor : 'rgba(31, 41, 55, 0.7)' }}
    >
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                 <TeamLogo logoKey={team.logo} className="w-full h-full rounded-full" />
            </div>
            <div>
                <p className="font-bold text-white text-base">{team.name}</p>
                <p className="text-xs text-gray-300">{team.shortName}</p>
            </div>
        </div>
    </button>
);

const TeamSelectionScreen: React.FC<TeamSelectionScreenProps> = ({ onMatchStart }) => {
    const [playerTeam, setPlayerTeam] = useState<Team | null>(null);
    const [opponentTeam, setOpponentTeam] = useState<Team | null>(null);
    const [activeTab, setActiveTab] = useState<TeamCategory>('international');

    const handleTeamSelect = (team: Team) => {
        if (!playerTeam) {
            setPlayerTeam(team);
        } else if (!opponentTeam) {
            setOpponentTeam(team);
        }
    };

    const resetSelection = () => {
        setPlayerTeam(null);
        setOpponentTeam(null);
    };

    // FIX: Ensure isSelectionComplete is a boolean. The logical AND `&&` can return the second operand if the first is truthy.
    const isSelectionComplete = !!(playerTeam && opponentTeam);
    const selectionPrompt = !playerTeam ? "Select Your Team" : "Select Opponent's Team";

    return (
        <div className="p-4 sm:p-8 bg-black/50 rounded-lg max-w-4xl mx-auto">
            <div className="text-center mb-6">
                 <h2 className="text-2xl sm:text-3xl font-semibold mb-2">{isSelectionComplete ? "Match-Up Ready!" : selectionPrompt}</h2>
                 <p className="text-gray-400">Choose from International, IPL, or PSL teams.</p>
            </div>

            <div className="flex justify-center border-b border-gray-600 mb-4">
                {(Object.keys(teamData) as TeamCategory[]).map(cat => (
                     <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 text-sm sm:text-base font-semibold uppercase transition-colors duration-200 ${
                            activeTab === cat ? 'border-b-2 border-green-400 text-green-400' : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6 h-64 overflow-y-auto pr-2">
                {teamData[activeTab].map(team => (
                    <TeamCard
                        key={team.name}
                        team={team}
                        onSelect={() => handleTeamSelect(team)}
                        isSelected={playerTeam?.name === team.name || opponentTeam?.name === team.name}
                        isDisabled={(playerTeam?.name === team.name && opponentTeam === null) || (isSelectionComplete ?? false)}
                    />
                ))}
            </div>

            <div className="mt-6 p-4 bg-gray-900/50 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-around items-center text-center">
                    <div className="w-full sm:w-2/5">
                        <p className="font-bold text-lg mb-2">YOUR TEAM</p>
                        {playerTeam ? (
                            <div className="flex items-center justify-center gap-3 p-2 rounded" style={{backgroundColor: playerTeam.primaryColor}}>
                                <TeamLogo logoKey={playerTeam.logo} className="w-8 h-8 rounded-full" />
                                <span className="font-semibold">{playerTeam.name}</span>
                            </div>
                        ) : <div className="p-2 bg-gray-700/50 rounded text-gray-400">Not Selected</div>}
                    </div>
                    <div className="text-2xl font-bold text-gray-400 my-2 sm:my-0">VS</div>
                    <div className="w-full sm:w-2/5">
                        <p className="font-bold text-lg mb-2">OPPONENT</p>
                        {opponentTeam ? (
                             <div className="flex items-center justify-center gap-3 p-2 rounded" style={{backgroundColor: opponentTeam.primaryColor}}>
                                <TeamLogo logoKey={opponentTeam.logo} className="w-8 h-8 rounded-full" />
                                <span className="font-semibold">{opponentTeam.name}</span>
                            </div>
                        ) : <div className="p-2 bg-gray-700/50 rounded text-gray-400">Not Selected</div>}
                    </div>
                </div>
            </div>

            <div className="mt-6 flex justify-center items-center gap-4">
                 <button
                    onClick={resetSelection}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
                >
                    Reset
                </button>
                <button
                    onClick={() => onMatchStart(playerTeam!, opponentTeam!)}
                    disabled={!isSelectionComplete}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                >
                    Start Match
                </button>
            </div>

        </div>
    );
};

export default TeamSelectionScreen;
