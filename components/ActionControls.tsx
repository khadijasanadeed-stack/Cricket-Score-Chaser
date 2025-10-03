import React, { useState, useMemo } from 'react';
import { BattingAction, GameState, Player, AIBattingAssistantResponse } from '../types';
import { getBattingSuggestion } from '../services/geminiService';
import { 
    DefensiveIcon, NormalIcon, AggressiveIcon, LoftedIcon, UpperCutIcon, SweepIcon, CoverDriveIcon, PullShotIcon, ScoopIcon,
    StraightDriveIcon, FlickIcon, LateCutIcon, ReverseSweepIcon, SlogSweepIcon, HelicopterShotIcon, OnDriveIcon, SquareCutIcon, HookShotIcon, SwitchHitIcon, BackfootPunchIcon, NurdleIcon,
    LegGlanceIcon, PaddleSweepIcon, RampShotIcon, DilscoopIcon, PowerPlayIcon, TapAndRunIcon, YorkerDefenseIcon, SparkleIcon,
    DefensiveProdIcon, GuideToThirdManIcon, StepOutAndDriveIcon
} from './icons';

interface ActionControlsProps {
  onPlay: (action: BattingAction) => void;
  isLoading: boolean;
  isPowerPlayAvailable: boolean;
  gameState: GameState;
  striker: Player | null;
  currentBowler: Player | null;
}

const ActionButton: React.FC<{
    action: BattingAction;
    label: string;
    description: string;
    icon: React.ReactNode;
    onClick: (action: BattingAction) => void;
    disabled: boolean;
    colorClasses: string;
    isSuggested?: boolean;
    suggestionReasoning?: string;
}> = ({ action, label, description, icon, onClick, disabled, colorClasses, isSuggested, suggestionReasoning }) => (
    <button
        onClick={() => onClick(action)}
        disabled={disabled}
        title={isSuggested && suggestionReasoning ? `AI Suggestion: ${suggestionReasoning}` : description}
        className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center gap-4 ${colorClasses} ${
            disabled ? 'cursor-not-allowed opacity-50' : 'hover:scale-105 hover:shadow-lg hover:shadow-current'
        } ${isSuggested ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-sky-400 animate-pulse shadow-lg shadow-sky-400/50' : ''}`}
    >
        <div className="w-10 h-10 flex-shrink-0">{icon}</div>
        <div>
            <p className="font-bold text-white">{label}</p>
            <p className="text-xs text-gray-200">{description}</p>
        </div>
    </button>
);


const ActionControls: React.FC<ActionControlsProps> = ({ onPlay, isLoading, isPowerPlayAvailable, gameState, striker, currentBowler }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAssistantEnabled, setIsAssistantEnabled] = useState(false);
  const [suggestion, setSuggestion] = useState<AIBattingAssistantResponse | null>(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);

  const handleGetSuggestion = async () => {
    if (!striker || !currentBowler) return;
    setIsSuggesting(true);
    setSuggestion(null);
    setSuggestionError(null);
    try {
        const result = await getBattingSuggestion(gameState, striker, currentBowler, gameState.fieldingSetup);
        setSuggestion(result);
    } catch (error) {
        setSuggestionError(error instanceof Error ? error.message : "An unknown error occurred.");
    } finally {
        setIsSuggesting(false);
    }
  };


  const actions = [
    // Low Risk / Grounded
    { type: BattingAction.DEFENSIVE, label: 'Defensive', description: 'Low risk, play it safe. Block it.', icon: <DefensiveIcon />, color: 'bg-sky-800/80 hover:bg-sky-700/90' },
    { type: BattingAction.DEFENSIVE_PROD, label: 'Defensive Prod', description: 'A firm push forward. Minimal runs, maximum safety.', icon: <DefensiveProdIcon />, color: 'bg-slate-700/80 hover:bg-slate-600/90' },
    { type: BattingAction.NORMAL, label: 'Normal', description: 'Standard shot, find the gaps for a single.', icon: <NormalIcon />, color: 'bg-emerald-800/80 hover:bg-emerald-700/90' },
    { type: BattingAction.YORKER_DEFENSE, label: 'Yorker Defense', description: 'Skillfully dig out a yorker. Survive the ball.', icon: <YorkerDefenseIcon />, color: 'bg-slate-700/80 hover:bg-slate-600/90' },
    { type: BattingAction.TAP_AND_RUN, label: 'Tap and Run', description: 'Drop it and run. High risk of a run-out!', icon: <TapAndRunIcon />, color: 'bg-gray-500/80 hover:bg-gray-400/90' },
    { type: BattingAction.NURDLE, label: 'Nurdle', description: 'Gently guide the ball for a quick single.', icon: <NurdleIcon />, color: 'bg-slate-600/80 hover:bg-slate-500/90' },
    { type: BattingAction.LEG_GLANCE, label: 'Leg Glance', description: 'Subtle deflection to the leg side. Fine.', icon: <LegGlanceIcon />, color: 'bg-lime-800/80 hover:bg-lime-700/90' },
    { type: BattingAction.FLICK, label: 'Flick', description: 'Wristy shot to the leg side. Good for 1s/2s.', icon: <FlickIcon />, color: 'bg-teal-700/80 hover:bg-teal-600/90' },
    { type: BattingAction.BACKFOOT_PUNCH, label: 'Backfoot Punch', description: 'Punch off back foot through off-side gaps.', icon: <BackfootPunchIcon />, color: 'bg-sky-700/80 hover:bg-sky-600/90' },
    
    // Classic Drives & Cuts (Medium Risk)
    { type: BattingAction.STRAIGHT_DRIVE, label: 'Straight Drive', description: 'Textbook shot straight down the ground.', icon: <StraightDriveIcon />, color: 'bg-blue-700/80 hover:bg-blue-600/90' },
    { type: BattingAction.COVER_DRIVE, label: 'Cover Drive', description: 'Classic stroke through the off-side.', icon: <CoverDriveIcon />, color: 'bg-cyan-700/80 hover:bg-cyan-600/90' },
    { type: BattingAction.ON_DRIVE, label: 'On Drive', description: 'Graceful drive on the leg side, past the bowler.', icon: <OnDriveIcon />, color: 'bg-teal-800/80 hover:bg-teal-700/90' },
    { type: BattingAction.SQUARE_CUT, label: 'Square Cut', description: 'Cut a short, wide ball away for four.', icon: <SquareCutIcon />, color: 'bg-cyan-800/80 hover:bg-cyan-700/90' },
    { type: BattingAction.LATE_CUT, label: 'Late Cut', description: 'Play it late, guide it fine. Needs timing.', icon: <LateCutIcon />, color: 'bg-slate-500/80 hover:bg-slate-400/90' },
    
    // Aggressive & Aerial (High Risk)
    { type: BattingAction.AGGRESSIVE, label: 'Aggressive', description: 'Grounded power shot, aiming for a FOUR.', icon: <AggressiveIcon />, color: 'bg-orange-700/80 hover:bg-orange-600/90' },
    { type: BattingAction.STEP_OUT_AND_DRIVE, label: 'Step Out & Drive', description: 'Charge the bowler! High risk, high reward drive.', icon: <StepOutAndDriveIcon />, color: 'bg-rose-800/80 hover:bg-rose-700/90' },
    { type: BattingAction.PULL_SHOT, label: 'Pull Shot', description: 'Attack the short ball. Risky but rewarding.', icon: <PullShotIcon />, color: 'bg-rose-700/80 hover:bg-rose-600/90' },
    { type: BattingAction.HOOK_SHOT, label: 'Hook Shot', description: 'Very aggressive shot to a high bouncer.', icon: <HookShotIcon />, color: 'bg-red-800/80 hover:bg-red-700/90' },
    { type: BattingAction.LOFTED, label: 'Lofted', description: 'Go for glory, clear the ropes!', icon: <LoftedIcon />, color: 'bg-red-700/80 hover:bg-red-600/90' },
    { type: BattingAction.SLOG_SWEEP, label: 'Slog Sweep', description: 'Powerful sweep, aiming for the stands.', icon: <SlogSweepIcon />, color: 'bg-red-800/80 hover:bg-red-700/90' },
    { type: BattingAction.HELICOPTER_SHOT, label: 'Helicopter', description: 'Unleash raw power. Go for a huge six.', icon: <HelicopterShotIcon />, color: 'bg-indigo-800/80 hover:bg-indigo-700/90' },
    
    // Unorthodox & Fancy
    { type: BattingAction.GUIDE_TO_THIRD_MAN, label: 'Guide to 3rd Man', description: 'Use pace of ball, guide it fine. Edge risk.', icon: <GuideToThirdManIcon />, color: 'bg-teal-600/80 hover:bg-teal-500/90' },
    { type: BattingAction.UPPER_CUT, label: 'Upper Cut', description: 'Risky, over the keeper. High edge chance.', icon: <UpperCutIcon />, color: 'bg-teal-600/80 hover:bg-teal-500/90' },
    { type: BattingAction.RAMP_SHOT, label: 'Ramp Shot', description: 'Use pace to go over slips. Very risky.', icon: <RampShotIcon />, color: 'bg-cyan-600/80 hover:bg-cyan-500/90' },
    { type: BattingAction.SCOOP, label: 'Scoop', description: 'Risky, over the keeper for 4/6.', icon: <ScoopIcon />, color: 'bg-pink-700/80 hover:bg-pink-600/90' },
    { type: BattingAction.DILSCOOP, label: 'Dilscoop', description: 'Flick it over your head. Audacious!', icon: <DilscoopIcon />, color: 'bg-orange-600/80 hover:bg-orange-500/90' },
    { type: BattingAction.SWEEP, label: 'Sweep', description: 'Find gaps against spinners. LBW risk.', icon: <SweepIcon />, color: 'bg-purple-700/80 hover:bg-purple-600/90' },
    { type: BattingAction.PADDLE_SWEEP, label: 'Paddle Sweep', description: "Very fine sweep, uses the bowler's pace.", icon: <PaddleSweepIcon />, color: 'bg-fuchsia-700/80 hover:bg-fuchsia-600/90' },
    { type: BattingAction.REVERSE_SWEEP, label: 'Reverse Sweep', description: 'Unorthodox. Surprise the bowler.', icon: <ReverseSweepIcon />, color: 'bg-amber-600/80 hover:bg-amber-500/90' },
    { type: BattingAction.SWITCH_HIT, label: 'Switch Hit', description: 'Change stance and attack. Very risky.', icon: <SwitchHitIcon />, color: 'bg-yellow-600/80 hover:bg-yellow-500/90' },
  ];

  const filteredActions = useMemo(() => {
    if (!searchQuery) {
        return actions;
    }
    return actions.filter(action =>
        action.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        action.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-slate-900/70 rounded-lg p-4 border border-slate-700 h-full flex flex-col md:col-span-1">
      <h2 className="text-xl font-bold text-emerald-400 mb-3 border-b-2 border-emerald-500 pb-2">Choose Your Shot</h2>
      
        <div className="p-3 bg-slate-800/50 rounded-lg mb-3 border border-slate-700">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <SparkleIcon className="w-5 h-5 text-sky-400" />
                    <label htmlFor="ai-assistant-toggle" className="font-semibold text-sky-400 cursor-pointer">AI Shot Assistant</label>
                </div>
                 <label htmlFor="ai-assistant-toggle" className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="ai-assistant-toggle" className="sr-only peer" checked={isAssistantEnabled} onChange={e => setIsAssistantEnabled(e.target.checked)}/>
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sky-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
                </label>
            </div>
             {isAssistantEnabled && (
                <div className="mt-3">
                    {!suggestion && !isSuggesting && !suggestionError && (
                         <button onClick={handleGetSuggestion} disabled={isLoading} className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all transform hover:scale-105 disabled:bg-slate-500 disabled:cursor-not-allowed">
                            Get Shot Suggestion
                        </button>
                    )}
                    {isSuggesting && (
                         <div className="text-center p-2 flex items-center justify-center gap-2 text-sky-300">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            AI is analyzing the field...
                        </div>
                    )}
                    {suggestionError && (
                        <div className="p-2 bg-red-900/50 text-red-300 text-sm rounded border border-red-700">
                            <p><span className="font-bold">Error:</span> {suggestionError}</p>
                            <button onClick={() => setSuggestionError(null)} className="text-xs mt-1 underline">Try again</button>
                        </div>
                    )}
                    {suggestion && (
                        <div className="p-3 bg-slate-900 border border-sky-500 rounded-lg text-left animate-fade-in">
                            <h4 className="font-bold text-sky-400 flex items-center gap-2">
                                <SparkleIcon className="w-5 h-5"/> AI Suggestion
                            </h4>
                            <p className="mt-1 text-sm text-slate-200">
                                <span className="font-bold text-white">{suggestion.suggestedShot.replace(/_/g, ' ')}:</span> {suggestion.reasoning}
                            </p>
                             <button onClick={() => { setSuggestion(null); setSuggestionError(null); }} className="mt-2 text-xs text-slate-400 hover:text-white hover:underline">Dismiss</button>
                        </div>
                    )}
                </div>
            )}
        </div>


      <div className="relative mb-3">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
          </span>
          <input
              type="text"
              placeholder="Filter shots..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 text-white py-2 pl-10 pr-4 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
          />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 flex-grow overflow-y-auto pr-2">
        {isPowerPlayAvailable && (
            <div className="col-span-full animate-pulse">
                <ActionButton
                    key={BattingAction.POWER_PLAY}
                    action={BattingAction.POWER_PLAY}
                    label="POWER PLAY"
                    description="All or nothing! Go for a huge SIX, but risk getting OUT."
                    icon={<PowerPlayIcon />}
                    onClick={onPlay}
                    disabled={isLoading}
                    colorClasses="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 shadow-lg shadow-orange-500/50"
                />
            </div>
        )}
        {filteredActions.length > 0 ? (
            filteredActions.map(action => (
                <ActionButton
                    key={action.type}
                    action={action.type}
                    label={action.label}
                    description={action.description}
                    icon={action.icon}
                    onClick={onPlay}
                    disabled={isLoading}
                    colorClasses={action.color}
                    isSuggested={suggestion?.suggestedShot === action.type}
                    suggestionReasoning={suggestion?.reasoning}
                />
            ))
        ) : (
            <div className="text-center text-slate-400 p-4 col-span-full">
                <p>No shots found.</p>
            </div>
        )}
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