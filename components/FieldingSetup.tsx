import React from 'react';
import { FieldingPosition, AIAssistantResponse } from '../types';
import Field from './Field';
import { SparkleIcon } from './icons';

const MAX_FIELDERS = 9; // Wicket-keeper and bowler are fixed

// Coordinates for each fielding position on an 800x550 SVG viewBox
const fieldingPositionsMap: Record<FieldingPosition, { x: number; y: number }> = {
    [FieldingPosition.SLIP]: { x: 495, y: 300 },
    [FieldingPosition.GULLY]: { x: 530, y: 340 },
    [FieldingPosition.POINT]: { x: 600, y: 380 },
    [FieldingPosition.COVER_POINT]: { x: 630, y: 330 },
    [FieldingPosition.COVER]: { x: 650, y: 275 },
    [FieldingPosition.EXTRA_COVER]: { x: 630, y: 220 },
    [FieldingPosition.MID_OFF]: { x: 550, y: 180 },
    [FieldingPosition.LONG_OFF]: { x: 500, y: 80 },
    [FieldingPosition.LONG_ON]: { x: 300, y: 80 },
    [FieldingPosition.MID_ON]: { x: 250, y: 180 },
    [FieldingPosition.MIDWICKET]: { x: 170, y: 220 },
    [FieldingPosition.DEEP_MIDWICKET]: { x: 100, y: 150 },
    [FieldingPosition.SQUARE_LEG]: { x: 150, y: 330 },
    [FieldingPosition.DEEP_SQUARE_LEG]: { x: 100, y: 400 },
    [FieldingPosition.FINE_LEG]: { x: 250, y: 420 },
    [FieldingPosition.DEEP_FINE_LEG]: { x: 200, y: 480 },
    [FieldingPosition.THIRD_MAN]: { x: 650, y: 450 },
};

interface FieldingSetupProps {
    currentSetup: FieldingPosition[];
    onSetupChange: (newSetup: FieldingPosition[]) => void;
    onConfirm: () => void;
    isLocked: boolean;
    isSuggestingField: boolean;
    aiSuggestion: AIAssistantResponse | null;
    onGetSuggestion: () => void;
    onApplySuggestion: () => void;
    onClearSuggestion: () => void;
}

const FieldingSetup: React.FC<FieldingSetupProps> = ({ currentSetup, onSetupChange, onConfirm, isLocked, isSuggestingField, aiSuggestion, onGetSuggestion, onApplySuggestion, onClearSuggestion }) => {
    const handleToggleFielder = (position: FieldingPosition) => {
        if (isLocked) return;

        const isAlreadyPlaced = currentSetup.includes(position);
        if (isAlreadyPlaced) {
            onSetupChange(currentSetup.filter(p => p !== position));
        } else if (currentSetup.length < MAX_FIELDERS) {
            onSetupChange([...currentSetup, position]);
        }
    };

    const isConfirmDisabled = currentSetup.length !== MAX_FIELDERS;

    return (
        <div className="relative w-full h-full bg-slate-900/70 rounded-lg p-2 border border-slate-700 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute top-2 left-2 right-2 flex justify-between items-center z-20 px-4">
                 <h3 className="text-xl font-bold text-white drop-shadow-md">
                    {isLocked ? 'Current Fielding Setup' : 'Set Your Field'}
                </h3>
                <div className="flex items-center gap-4">
                    {!isLocked && (
                        <button 
                            onClick={onGetSuggestion}
                            disabled={isSuggestingField}
                            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-1 px-3 rounded-lg text-sm transition-all transform hover:scale-105 disabled:bg-slate-500 disabled:cursor-not-allowed"
                        >
                            {isSuggestingField ? (
                                <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                Thinking...
                                </>
                            ) : (
                                <>
                                <SparkleIcon className="w-4 h-4" />
                                Suggest Field
                                </>
                            )}
                        </button>
                    )}
                    <div className={`text-lg font-bold px-3 py-1 rounded ${currentSetup.length === MAX_FIELDERS ? 'bg-green-500' : 'bg-yellow-500'} text-white`}>
                        {currentSetup.length} / {MAX_FIELDERS}
                    </div>
                </div>
            </div>
            
            <div className="w-full h-full relative">
                <div className="absolute inset-0">
                    <Field />
                </div>
                <svg viewBox="0 0 800 550" className="absolute inset-0 z-10 overflow-visible">
                    {Object.entries(fieldingPositionsMap).map(([position, coords]) => {
                        const isPlaced = currentSetup.includes(position as FieldingPosition);
                        const isSuggested = !!aiSuggestion?.suggestedPositions.includes(position as FieldingPosition);
                        
                        let fill = 'rgba(255, 255, 255, 0.2)';
                        let stroke = '#9CA3AF';

                        if (isPlaced) {
                            fill = '#10B981'; // Green for placed
                            stroke = '#FFFFFF';
                        } else if (isSuggested) {
                            fill = 'rgba(56, 189, 248, 0.5)'; // Blue for suggested
                            stroke = '#0284C7';
                        }

                        return (
                            <g
                                key={position}
                                onClick={() => handleToggleFielder(position as FieldingPosition)}
                                className={!isLocked ? 'cursor-pointer' : 'cursor-default'}
                                aria-label={`Fielding position: ${position}`}
                            >
                                <circle
                                    cx={coords.x}
                                    cy={coords.y}
                                    r="12"
                                    fill={fill}
                                    stroke={stroke}
                                    strokeWidth="2"
                                    className="transition-all duration-200"
                                />
                                 {isSuggested && !isPlaced && (
                                    <circle
                                        cx={coords.x}
                                        cy={coords.y}
                                        r="16"
                                        fill="none"
                                        stroke="#38BDF8"
                                        strokeWidth="2"
                                        className="opacity-75 animate-pulse"
                                    />
                                 )}
                                 <text
                                    x={coords.x}
                                    y={coords.y}
                                    dy=".3em"
                                    textAnchor="middle"
                                    fill="white"
                                    fontSize="10"
                                    className="font-black pointer-events-none"
                                >
                                    F
                                </text>
                                <title>{position}</title>
                            </g>
                        );
                    })}
                </svg>
            </div>

            {aiSuggestion && !isLocked && (
                <div className="absolute bottom-4 left-4 right-4 z-20 bg-slate-900/80 backdrop-blur-sm border border-sky-500 rounded-lg p-3 text-center">
                    <h4 className="font-bold text-sky-400 flex items-center justify-center gap-2"><SparkleIcon className="w-5 h-5"/> AI Assistant's Tactic</h4>
                    <p className="text-slate-200 text-sm my-2">{aiSuggestion.reasoning}</p>
                    <div className="flex justify-center gap-3">
                        <button onClick={onClearSuggestion} className="bg-slate-600 hover:bg-slate-700 text-white font-semibold py-1 px-4 rounded text-sm">Dismiss</button>
                        <button onClick={onApplySuggestion} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-1 px-4 rounded text-sm">Apply Suggestion</button>
                    </div>
                </div>
            )}

            {!isLocked && !aiSuggestion && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                     <button
                        onClick={onConfirm}
                        disabled={isConfirmDisabled}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
                    >
                        Confirm Field
                    </button>
                </div>
            )}
        </div>
    );
};

export default FieldingSetup;