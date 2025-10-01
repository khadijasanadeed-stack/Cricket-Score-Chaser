
import React from 'react';
import { BattingAction } from '../types';
import { DefensiveIcon, NormalIcon, AggressiveIcon, LoftedIcon, UpperCutIcon, SweepIcon } from './icons';

interface ActionControlsProps {
  onPlay: (action: BattingAction) => void;
  isLoading: boolean;
}

const ActionButton: React.FC<{
    action: BattingAction;
    label: string;
    description: string;
    icon: React.ReactNode;
    onClick: (action: BattingAction) => void;
    disabled: boolean;
    colorClasses: string;
}> = ({ action, label, description, icon, onClick, disabled, colorClasses }) => (
    <button
        onClick={() => onClick(action)}
        disabled={disabled}
        className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-4 ${colorClasses} ${
            disabled ? 'cursor-not-allowed opacity-50' : 'hover:scale-105 hover:shadow-lg'
        }`}
    >
        <div className="w-10 h-10 flex-shrink-0">{icon}</div>
        <div>
            <p className="font-bold text-white">{label}</p>
            <p className="text-xs text-gray-200">{description}</p>
        </div>
    </button>
);


const ActionControls: React.FC<ActionControlsProps> = ({ onPlay, isLoading }) => {
  const actions = [
    { type: BattingAction.DEFENSIVE, label: 'Defensive', description: 'Low risk, low reward. Play it safe.', icon: <DefensiveIcon />, color: 'bg-blue-600/80 hover:bg-blue-700/90' },
    { type: BattingAction.NORMAL, label: 'Normal', description: 'Standard shot, find the gaps.', icon: <NormalIcon />, color: 'bg-green-600/80 hover:bg-green-700/90' },
    { type: BattingAction.AGGRESSIVE, label: 'Aggressive', description: 'High risk, aim for the boundary.', icon: <AggressiveIcon />, color: 'bg-orange-600/80 hover:bg-orange-700/90' },
    { type: BattingAction.LOFTED, label: 'Lofted', description: 'Go for glory, clear the ropes!', icon: <LoftedIcon />, color: 'bg-red-700/80 hover:bg-red-800/90' },
    { type: BattingAction.UPPER_CUT, label: 'Upper Cut', description: 'Risky, over the keeper. High edge chance.', icon: <UpperCutIcon />, color: 'bg-teal-600/80 hover:bg-teal-700/90' },
    { type: BattingAction.SWEEP, label: 'Sweep', description: 'Find gaps against spinners. LBW risk.', icon: <SweepIcon />, color: 'bg-purple-600/80 hover:bg-purple-700/90' },
  ];

  return (
    <div className="bg-gray-900/70 rounded-lg p-4 border border-gray-700 h-full flex flex-col">
      <h2 className="text-xl font-bold text-green-400 mb-3 border-b-2 border-green-500 pb-2">Choose Your Shot</h2>
      <div className="space-y-3 flex-grow">
        {actions.map(action => (
             <ActionButton
                key={action.type}
                action={action.type}
                label={action.label}
                description={action.description}
                icon={action.icon}
                onClick={onPlay}
                disabled={isLoading}
                colorClasses={action.color}
            />
        ))}
      </div>
      {isLoading && (
        <div className="text-center mt-4 flex items-center justify-center gap-2 text-yellow-400">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            AI is thinking...
        </div>
      )}
    </div>
  );
};

export default ActionControls;
