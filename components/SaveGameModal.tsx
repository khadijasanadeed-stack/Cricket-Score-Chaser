import React, { useState } from 'react';
import { SavedGame } from '../types';

interface SaveGameModalProps {
    savedGames: SavedGame[];
    onSave: (name: string, idToOverwrite?: string) => void;
    onCancel: () => void;
    maxSlots: number;
}

const SaveGameModal: React.FC<SaveGameModalProps> = ({ savedGames, onSave, onCancel, maxSlots }) => {
    const [saveName, setSaveName] = useState('');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [confirmOverwrite, setConfirmOverwrite] = useState(false);

    const handleSelectSlot = (game: SavedGame) => {
        setSaveName(game.name);
        setSelectedId(game.id);
        setConfirmOverwrite(false); // Reset confirmation on new selection
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSaveName(e.target.value);
        // Deselect if user starts typing a new name different from the selected slot's name
        if (selectedId && savedGames.find(g => g.id === selectedId)?.name !== e.target.value) {
            setSelectedId(null);
        }
        setConfirmOverwrite(false);
    };

    const handleSaveClick = () => {
        if (!saveName.trim()) return;

        // If a slot is selected and we haven't confirmed yet, show confirmation.
        if (selectedId && !confirmOverwrite) {
            setConfirmOverwrite(true);
            return;
        }

        // Proceed with saving (either new or overwrite)
        onSave(saveName.trim(), selectedId || undefined);
    };

    const slots = Array.from({ length: maxSlots }).map((_, index) => {
        return savedGames[index] || null;
    });

    const isNewSaveSlotAvailable = savedGames.length < maxSlots;
    
    const getButtonText = () => {
        if (selectedId) {
            return confirmOverwrite ? 'Confirm Overwrite' : 'Overwrite Save';
        }
        return 'Save to New Slot';
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border-2 border-emerald-500 rounded-lg shadow-2xl p-6 w-full max-w-lg text-center">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">Save Game</h2>
                <p className="text-slate-300 mb-6">Name your save file and choose a slot to save or overwrite.</p>

                <div className="space-y-3 mb-6">
                    {slots.map((game, index) => (
                        <div
                            key={game?.id || `empty-${index}`}
                            onClick={() => game && handleSelectSlot(game)}
                            className={`p-3 rounded-lg text-left transition-colors duration-200 border-2 flex justify-between items-center ${
                                selectedId === game?.id
                                ? 'border-yellow-400 bg-yellow-900/50 ring-2 ring-yellow-500/50'
                                : 'border-slate-700 bg-slate-800'
                            } ${game ? 'cursor-pointer hover:border-slate-500' : ''}`}
                        >
                            {game ? (
                                <div>
                                    <p className="font-bold text-white">{game.name}</p>
                                    <p className="text-xs text-slate-400">{game.summary} - {new Date(game.timestamp).toLocaleDateString()}</p>
                                </div>
                            ) : (
                                <p className="text-slate-500">Empty Slot {index + 1}</p>
                            )}
                            {selectedId === game?.id && (
                                <span className="text-yellow-400 font-bold text-sm">SELECTED</span>
                            )}
                        </div>
                    ))}
                </div>

                <input
                    type="text"
                    placeholder="Enter save name..."
                    value={saveName}
                    onChange={handleNameChange}
                    className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-4"
                />
                
                {confirmOverwrite && selectedId && (
                     <div className="bg-red-900/50 border border-red-700 p-3 rounded-lg text-red-300 text-sm mb-4">
                        Are you sure you want to overwrite this save file? This action cannot be undone.
                    </div>
                )}


                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={() => {
                            if (confirmOverwrite) {
                                setConfirmOverwrite(false); // Cancel the overwrite confirmation
                            } else {
                                onCancel(); // Cancel the whole save dialog
                            }
                        }}
                        className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
                    >
                        {confirmOverwrite ? 'Cancel' : 'Back to Game'}
                    </button>
                    <button
                        onClick={handleSaveClick}
                        disabled={!saveName.trim() || (!isNewSaveSlotAvailable && !selectedId)}
                        className={`font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 disabled:cursor-not-allowed disabled:scale-100 
                            ${selectedId && confirmOverwrite ? 'bg-red-600 hover:bg-red-700 text-white' : ''}
                            ${selectedId && !confirmOverwrite ? 'bg-yellow-600 hover:bg-yellow-700 text-white' : ''}
                            ${!selectedId ? 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white disabled:from-slate-500 disabled:to-slate-600' : ''}
                        `}
                    >
                        {getButtonText()}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SaveGameModal;