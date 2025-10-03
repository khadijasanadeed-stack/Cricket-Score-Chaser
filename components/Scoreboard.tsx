import React from 'react';
import { LastOutcome, Team, Player, BowlerMood } from '../types';
import { BatIcon, WicketIcon } from './icons';
import { TeamLogo } from './TeamLogo';

interface ScoreboardProps {
  score: number;
  wickets: number;
  balls: number;
  target: number;
  maxBalls: number;
  maxWickets: number;
  lastOutcome: LastOutcome | null;
  playerTeam: Team | null;
  opponentTeam: Team | null;
  striker: Player | null;
  nonStriker: Player | null;
  currentBowler: Player | null;
}

const getBowlerMood = (bowler: Player | null, lastOutcome: LastOutcome | null): BowlerMood => {
    if (!bowler) {
      return BowlerMood.NEUTRAL;
    }
  
    // 'On Fire' always takes precedence, even on the first ball.
    if (lastOutcome?.isWicket) {
      return BowlerMood.ON_FIRE;
    }

    // Don't show economy-based moods until a few balls are bowled.
    if (bowler.ballsBowled < 3) {
        return BowlerMood.NEUTRAL;
    }
  
    const economyRate = (bowler.runsConceded / bowler.ballsBowled) * 6;
  
    if (economyRate >= 12) {
        return BowlerMood.EXPENSIVE;
    }
    if (economyRate <= 6) {
        return BowlerMood.ECONOMICAL;
    }
  
    return BowlerMood.NEUTRAL;
};

const MomentumBar: React.FC<{ momentum: number }> = ({ momentum }) => {
    const percentage = Math.max(0, Math.min(100, momentum));
    const color =
        percentage > 85 ? 'bg-red-500' :
        percentage > 65 ? 'bg-orange-500' :
        percentage > 35 ? 'bg-yellow-500' :
        percentage > 15 ? 'bg-sky-500' :
        'bg-blue-600';

    let title = 'Neutral Form';
    if (percentage > 85) title = 'On Fire!';
    else if (percentage > 65) title = 'Good Form';
    else if (percentage < 35) title = 'Struggling';
    else if (percentage < 15) title = 'Ice Cold';

    return (
        <div className="w-full bg-slate-700 rounded-full h-1.5 mt-1" title={`${title} (Momentum: ${momentum})`}>
            <div
                className={`h-1.5 rounded-full transition-all duration-300 ${color}`}
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

const BatsmanStatLine: React.FC<{ player: Player | null; onStrike: boolean }> = ({ player, onStrike }) => (
    <div className="flex flex-col gap-1">
        <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
                {onStrike && <BatIcon className="w-4 h-4 text-yellow-400 animate-pulse" />}
                <span className={`font-semibold ${onStrike ? 'text-white' : 'text-slate-300'}`}>{player?.name ?? '...'}</span>
            </div>
            <div className="flex gap-4">
                <span className="font-bold w-8 text-right">{player?.runs ?? 0}</span>
                <span className="text-slate-400 w-8 text-left">({player?.balls ?? 0})</span>
            </div>
        </div>
         {player && <MomentumBar momentum={player.momentum} />}
    </div>
);


const Scoreboard: React.FC<ScoreboardProps> = ({ score, wickets, balls, target, maxBalls, maxWickets, lastOutcome, playerTeam, opponentTeam, striker, nonStriker, currentBowler }) => {
  const runsNeeded = target - score;
  const ballsRemaining = maxBalls - balls;
  
  const outcomeColor = lastOutcome?.isWicket ? 'bg-red-500 shadow-red-500/50' : 
                       lastOutcome?.runs === 4 ? 'bg-blue-500 shadow-blue-500/50' :
                       lastOutcome?.runs === 6 ? 'bg-purple-600 shadow-purple-600/50' :
                       'bg-slate-600';

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`;
  
  const bowlerMood = getBowlerMood(currentBowler, lastOutcome);
  const moodIndicator = {
    [BowlerMood.ON_FIRE]: { icon: '🔥', title: 'On Fire! This bowler took a wicket on the last ball.' },
    [BowlerMood.EXPENSIVE]: { icon: '💸', title: 'Expensive! This bowler is conceding a lot of runs.' },
    [BowlerMood.ECONOMICAL]: { icon: '💰', title: 'Economical! This bowler is keeping the runs down.' },
    [BowlerMood.NEUTRAL]: { icon: null, title: null },
  };
  const currentMood = moodIndicator[bowlerMood];

  return (
    <div className="bg-slate-900/70 rounded-xl p-4 shadow-lg border border-slate-700 space-y-4">
      {/* Main Score & Teams */}
      <div className="flex justify-between items-center">
        <div className="text-left flex items-center gap-3">
          {opponentTeam && <div className="w-12 h-12 hidden sm:block"><TeamLogo logo={opponentTeam.logo} teamName={opponentTeam.name} /></div>}
          <div>
            <div className="text-slate-400 text-sm tracking-wider uppercase">{opponentTeam?.name ?? 'TARGET'}</div>
            <div className="text-3xl font-bold text-yellow-400">{target}</div>
          </div>
        </div>
        <div className="text-center">
            {lastOutcome && (
                <div className={`px-4 py-1 rounded-full text-white font-bold text-sm shadow-lg ${outcomeColor}`}>
                    Last Ball: {lastOutcome.outcome}
                </div>
            )}
        </div>
        <div className="text-right flex items-center gap-3">
          <div>
            <div className="text-slate-400 text-sm tracking-wider uppercase">{playerTeam?.shortName ?? 'SCORE'}</div>
            <div className="flex items-baseline justify-end gap-2 font-black">
              <span className="text-5xl">{score}</span>
              <span className="text-3xl text-slate-400">/</span>
              <span className="text-5xl text-red-500">{wickets}</span>
            </div>
            <div className="text-xs text-slate-300">Overs: {overs}</div>
          </div>
          {playerTeam && <div className="w-12 h-12 hidden sm:block"><TeamLogo logo={playerTeam.logo} teamName={playerTeam.name} /></div>}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-slate-700 rounded-full h-2.5">
        <div 
          className="h-2.5 rounded-full transition-all duration-300" 
          style={{ 
            width: `${(score / target) * 100}%`,
            backgroundColor: playerTeam?.primaryColor ?? '#10B981'
          }}
        ></div>
      </div>

      {/* Player Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Batting Card */}
          <div className="bg-slate-800/50 p-3 rounded-lg space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-400 uppercase tracking-wider mb-1">
                 <h3 className="font-bold text-emerald-400">Batting</h3>
                 <div className="flex gap-4">
                    <span className="w-8 text-right">Runs</span>
                    <span className="w-8 text-left">(Balls)</span>
                 </div>
              </div>
              <BatsmanStatLine player={striker} onStrike={true} />
              <div className="border-t border-slate-700/50 my-1"></div>
              <BatsmanStatLine player={nonStriker} onStrike={false} />
          </div>

          {/* Bowling Card */}
          <div className="bg-slate-800/50 p-3 rounded-lg flex flex-col justify-between">
               <div>
                    <h3 className="text-sm font-bold text-red-400 mb-2 uppercase tracking-wider">Bowling</h3>
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="font-semibold text-white flex items-center gap-2">
                                {currentBowler?.name}
                                {currentMood.icon && (
                                    <span title={currentMood.title ?? ''} className="text-lg cursor-help">{currentMood.icon}</span>
                                )}
                            </div>
                            <div className="text-xs text-slate-400">{currentBowler?.teamShortName}</div>
                        </div>
                        <div className="flex gap-4 text-center">
                            <div>
                                <div className="text-xs text-slate-400">W</div>
                                <div className="text-lg font-bold">{currentBowler?.wickets ?? 0}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">R</div>
                                <div className="text-lg font-bold">{currentBowler?.runsConceded ?? 0}</div>
                            </div>
                        </div>
                    </div>
               </div>
               {currentBowler && <MomentumBar momentum={currentBowler.momentum} />}
          </div>
      </div>

      {/* Match Summary */}
      <div className="flex justify-between text-sm md:text-base font-semibold pt-2 border-t border-slate-700">
        <div className="flex items-center gap-2">
            <BatIcon className="w-5 h-5 text-emerald-400" />
            <span>Need {runsNeeded > 0 ? runsNeeded : 0} runs in {ballsRemaining} balls</span>
        </div>
        <div className="flex items-center gap-2">
            <WicketIcon className="w-5 h-5 text-red-400"/>
            <span>{maxWickets - wickets} wickets remaining</span>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
