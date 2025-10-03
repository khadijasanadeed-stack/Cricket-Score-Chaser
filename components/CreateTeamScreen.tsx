import React, { useState, useMemo } from 'react';
import { PlayerRole, Team } from '../types';

interface CreateTeamScreenProps {
  playerPool: { name: string; role: PlayerRole }[];
  onTeamCreated: (team: Team, shouldSave: boolean) => void;
  onCancel: () => void;
}

const PlayerPoolItem: React.FC<{
  player: { name: string; role: PlayerRole };
  onAdd: () => void;
  isAdded: boolean;
}> = ({ player, onAdd, isAdded }) => (
  <div className={`p-2 flex justify-between items-center rounded transition-colors duration-200 ${isAdded ? 'bg-slate-700' : 'bg-slate-800'}`}>
    <div>
      <p className="font-semibold text-white">{player.name}</p>
      <p className="text-xs text-slate-400">{player.role}</p>
    </div>
    <button
      onClick={onAdd}
      disabled={isAdded}
      className={`px-3 py-1 text-xs font-bold rounded transition-colors duration-200 ${isAdded ? 'bg-slate-600 text-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
    >
      {isAdded ? 'Added' : 'Add'}
    </button>
  </div>
);

const RosterItem: React.FC<{
  player: { name: string; role: PlayerRole } | null;
  index: number;
  onRemove: (index: number) => void;
  onRoleChange: (index: number, newRole: PlayerRole) => void;
}> = ({ player, index, onRemove, onRoleChange }) => (
  <div className="p-2 flex justify-between items-center bg-slate-700/50 rounded gap-2">
    {player ? (
      <>
        <div className="flex-grow">
          <p className="font-semibold text-white">{player.name}</p>
          <select 
            value={player.role} 
            onChange={(e) => onRoleChange(index, e.target.value as PlayerRole)}
            className="w-full bg-slate-600 text-slate-200 text-xs p-1 mt-1 rounded border-none focus:ring-2 focus:ring-emerald-500"
          >
            {Object.values(PlayerRole).map(role => <option key={role} value={role}>{role}</option>)}
          </select>
        </div>
        <button onClick={() => onRemove(index)} className="px-2 py-1 text-xs font-bold rounded-full bg-red-600 hover:bg-red-700 text-white flex-shrink-0">
          X
        </button>
      </>
    ) : (
      <p className="text-slate-500 text-sm">Player Slot {index + 1}</p>
    )}
  </div>
);

const CreateTeamScreen: React.FC<CreateTeamScreenProps> = ({ playerPool, onTeamCreated, onCancel }) => {
  const [teamName, setTeamName] = useState('');
  const [shortName, setShortName] = useState('');
  const [roster, setRoster] = useState<( { name: string; role: PlayerRole } | null)[]>(Array(11).fill(null));
  const [filter, setFilter] = useState<PlayerRole | 'All'>('All');
  
  const handleAddPlayer = (player: { name: string; role: PlayerRole }) => {
    const firstEmptyIndex = roster.findIndex(p => p === null);
    if (firstEmptyIndex !== -1) {
      const newRoster = [...roster];
      newRoster[firstEmptyIndex] = { ...player };
      setRoster(newRoster);
    }
  };

  const handleRemovePlayer = (index: number) => {
    const newRoster = [...roster];
    newRoster[index] = null;
    setRoster(newRoster);
  };
  
  const handleRoleChange = (index: number, newRole: PlayerRole) => {
    const newRoster = [...roster];
    if (newRoster[index]) {
        newRoster[index]!.role = newRole;
        setRoster(newRoster);
    }
  };

  const filteredPool = useMemo(() => {
    if (filter === 'All') return playerPool;
    return playerPool.filter(p => p.role === filter);
  }, [filter, playerPool]);

  const rosteredPlayerNames = useMemo(() => new Set(roster.filter(p => p).map(p => p!.name)), [roster]);

  const isFormValid = teamName.trim() !== '' &&
                      shortName.trim().length === 3 &&
                      roster.every(p => p !== null);

  const handleSubmit = (shouldSave: boolean) => {
    if (!isFormValid) return;
    const finalRoster = roster.map(p => ({ name: p!.name, role: p!.role }));
    
    const randomColor = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

    const newTeam: Team = {
      name: teamName.trim(),
      shortName: shortName.trim().toUpperCase(),
      logo: shortName.trim().toUpperCase(),
      primaryColor: randomColor(),
      secondaryColor: randomColor(),
      type: 'ipl', // Use a default type for styling
      players: finalRoster,
      isCustom: true,
    };
    onTeamCreated(newTeam, shouldSave);
  };

  return (
    <div className="p-4 sm:p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-semibold">Create Your Team</h2>
        <p className="text-slate-400">Build your squad of 11 players and lead them to victory.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Player Pool */}
        <div className="bg-slate-900/50 p-4 rounded-lg">
          <h3 className="text-xl font-bold text-emerald-400 mb-3">Player Pool</h3>
          <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
            <button onClick={() => setFilter('All')} className={`px-3 py-1 text-sm rounded-full ${filter === 'All' ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>All</button>
            {Object.values(PlayerRole).map(role => (
              <button key={role} onClick={() => setFilter(role)} className={`px-3 py-1 text-sm rounded-full whitespace-nowrap ${filter === role ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                {role}
              </button>
            ))}
          </div>
          <div className="space-y-2 h-96 overflow-y-auto pr-2">
            {filteredPool.map(player => (
              <PlayerPoolItem 
                key={player.name}
                player={player} 
                onAdd={() => handleAddPlayer(player)}
                isAdded={rosteredPlayerNames.has(player.name)}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Your Team */}
        <div className="bg-slate-900/50 p-4 rounded-lg">
          <h3 className="text-xl font-bold text-yellow-400 mb-3">Your Custom Team</h3>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input 
              type="text" 
              placeholder="Short Name (e.g., CTM)"
              value={shortName}
              onChange={(e) => setShortName(e.target.value.toUpperCase().slice(0, 3))}
              maxLength={3}
              className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <div className="space-y-2 h-80 overflow-y-auto pr-2 border-t border-b border-slate-700 py-2">
                {roster.map((player, index) => (
                    <RosterItem 
                        key={index}
                        player={player}
                        index={index}
                        onRemove={handleRemovePlayer}
                        onRoleChange={handleRoleChange}
                    />
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <button onClick={onCancel} className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg">
          Cancel
        </button>
        <button onClick={() => handleSubmit(false)} disabled={!isFormValid} className="w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg disabled:bg-slate-500 disabled:cursor-not-allowed">
          Use Team (Don't Save)
        </button>
        <button onClick={() => handleSubmit(true)} disabled={!isFormValid} className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed">
          Save & Use Team
        </button>
      </div>
    </div>
  );
};

export default CreateTeamScreen;