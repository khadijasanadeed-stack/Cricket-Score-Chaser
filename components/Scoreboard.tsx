import React from 'react';
import { LastOutcome, Team, Player } from '../types';
import { BatIcon, WicketIcon } from './icons';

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
  currentBatsman: Player | null;
  currentBowler: Player | null;
}

const PlayerStat: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div>
    <div className="text-xs text-gray-400 uppercase">{label}</div>
    <div className="text-lg font-bold">{value}</div>
  </div>
);

const Scoreboard: React.FC<ScoreboardProps> = ({ score, wickets, balls, target, maxBalls, maxWickets, lastOutcome, playerTeam, opponentTeam, currentBatsman, currentBowler }) => {
  const runsNeeded = target - score;
  const ballsRemaining = maxBalls - balls;
  
  const outcomeColor = lastOutcome?.isWicket ? 'bg-red-500' : 
                       lastOutcome?.runs === 4 ? 'bg-blue-500' :
                       lastOutcome?.runs === 6 ? 'bg-purple-600' :
                       'bg-gray-600';

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`;

  return (
    <div className="bg-gray-800/80 rounded-lg p-4 shadow-lg border border-gray-600 space-y-4">
      {/* Main Score & Teams */}
      <div className="flex justify-between items-center">
        <div className="text-left flex items-center gap-3">
          {opponentTeam && <span className="text-3xl hidden sm:inline">{opponentTeam.logo}</span>}
          <div>
            <div className="text-gray-400 text-sm">{opponentTeam?.name ?? 'TARGET'}</div>
            <div className="text-3xl font-bold text-yellow-400">{target}</div>
          </div>
        </div>
        <div className="text-center">
            {lastOutcome && (
                <div className={`px-4 py-1 rounded-full text-white font-bold text-sm shadow-md ${outcomeColor}`}>
                    Last Ball: {lastOutcome.outcome}
                </div>
            )}
        </div>
        <div className="text-right flex items-center gap-3">
          <div>
            <div className="text-gray-400 text-sm">{playerTeam?.shortName ?? 'SCORE'}</div>
            <div className="flex items-center justify-end gap-2 text-3xl font-bold">
              <span>{score}</span>
              <span>/</span>
              <span className="text-red-500">{wickets}</span>
            </div>
            <div className="text-xs text-gray-300">Overs: {overs}</div>
          </div>
          {playerTeam && <span className="text-3xl hidden sm:inline">{playerTeam.logo}</span>}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div 
          className="h-2.5 rounded-full transition-all duration-300" 
          style={{ 
            width: `${(score / target) * 100}%`,
            backgroundColor: playerTeam?.primaryColor ?? '#10B981'
          }}
        ></div>
      </div>

      {/* Player Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center md:text-left">
          {/* Batsman */}
          <div className="bg-black/20 p-3 rounded-lg">
              <h3 className="text-sm font-bold text-green-400 mb-2">ON STRIKE</h3>
              <div className="flex justify-around items-center">
                <div>
                  <div className="font-semibold">{currentBatsman?.name}</div>
                  <div className="text-xs text-gray-400">{currentBatsman?.teamShortName}</div>
                </div>
                <div className="flex gap-4">
                  <PlayerStat label="Runs" value={currentBatsman?.runs ?? 0} />
                  <PlayerStat label="Balls" value={currentBatsman?.balls ?? 0} />
                </div>
              </div>
          </div>
          {/* Bowler */}
          <div className="bg-black/20 p-3 rounded-lg">
               <h3 className="text-sm font-bold text-red-400 mb-2">BOWLING</h3>
               <div className="flex justify-around items-center">
                <div>
                  <div className="font-semibold">{currentBowler?.name}</div>
                  <div className="text-xs text-gray-400">{currentBowler?.teamShortName}</div>
                </div>
                 <div className="flex gap-4">
                  <PlayerStat label="W" value={currentBowler?.wickets ?? 0} />
                  <PlayerStat label="Runs" value={currentBowler?.runsConceded ?? 0} />
                </div>
              </div>
          </div>
      </div>

      {/* Match Summary */}
      <div className="flex justify-between text-sm md:text-base font-semibold pt-2 border-t border-gray-700">
        <div className="flex items-center gap-2">
            <BatIcon className="w-5 h-5 text-green-400" />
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