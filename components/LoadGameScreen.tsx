import React, { useState } from 'react';
import { SavedGame } from '../types';

interface LoadGameScreenProps {
    savedGames: SavedGame[];
    onLoad: (id: string) => void;
    onDelete: (id: string) => void;
    onCancel: () => void;
}

const LoadGameScreen: React.FC<LoadGameScreenProps> = ({ savedGames, onLoad, onDelete, onCancel }) => {
    const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

    const handleSelectGame = (id: string) => {
        if (confirmDeleteId) return; // Don't allow selection change during delete confirmation
        setSelectedGameId(prevId => (prevId === id ? null : id));
    };

    const handleDeleteClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation(); // Prevent row selection when clicking delete
        setConfirmDeleteId(id);
    };
    
    const handleConfirmDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        onDelete(id);
        setConfirmDeleteId(null);
        if (selectedGameId === id) {
            setSelectedGameId(null);
        }
    };
    
    const handleCancelDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        setConfirmDeleteId(null);
    };

    return (
        <div className="p-4 sm:p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-2xl mx-auto">
            {confirmDeleteId && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-900 border-2 border-red-500 rounded-lg shadow-2xl p-6 w-full max-w-sm text-center">
                        <h3 className="text-2xl font-bold text-red-400 mb-4">Confirm Deletion</h3>
                        <p className="text-slate-300 mb-6">Are you sure you want to permanently delete this saved game?</p>
                        <div className="flex justify-center gap-4">
                            <button onClick={handleCancelDelete} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg">Cancel</button>
                            <button onClick={(e) => handleConfirmDelete(e, confirmDeleteId)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg">Delete</button>
                        </div>
                    </div>
                </div>
            )}
            <div className="text-center mb-6">
                <h2 className="text-3xl font-semibold text-emerald-400">Load Game</h2>
                <p className="text-slate-400">Select a game to continue your chase.</p>
            </div>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 mb-6">
                {savedGames.length > 0 ? (
                    [...savedGames].sort((a,b) => b.timestamp - a.timestamp).map(game => (
                        <div 
                            key={game.id} 
                            onClick={() => handleSelectGame(game.id)}
                            className={`p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                                selectedGameId === game.id ? 'border-sky-400 bg-sky-900/50' : 'border-slate-700 bg-slate-800/70 hover:border-slate-500'
                            }`}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{game.name}</h3>
                                    <p className="text-yellow-400 font-semibold">{game.summary}</p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Saved: {new Date(game.timestamp).toLocaleString()}
                                    </p>
                                </div>
                                <button 
                                    onClick={(e) => handleDeleteClick(e, game.id)} 
                                    className="bg-red-800 hover:bg-red-700 text-red-300 font-bold py-2 px-4 rounded transition-transform hover:scale-105"
                                    aria-label={`Delete saved game ${game.name}`}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-slate-400 text-lg">No saved games found.</p>
                    </div>
                )}
            </div>
            
            <div className="mt-4 flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={onCancel}
                    className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
                >
                    Back
                </button>
                <button
                    onClick={() => selectedGameId && onLoad(selectedGameId)}
                    disabled={!selectedGameId}
                    className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 disabled:bg-slate-500 disabled:cursor-not-allowed"
                >
                    Load Selected Game
                </button>
            </div>
        </div>
    );
};

export default LoadGameScreen;