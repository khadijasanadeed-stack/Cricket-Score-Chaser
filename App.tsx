import React, { useState, useCallback, useMemo } from 'react';
import GameScreen from './components/GameScreen';
import { GameState, GamePhase, BattingAction, Team, MatchSettings, Player, Difficulty } from './types';
import { DEFAULT_OVERS, DEFAULT_TARGET_RUNS, DEFAULT_WICKETS, DEFAULT_DIFFICULTY } from './constants';
import { generatePlayByPlay } from './services/geminiService';
import GameOverScreen from './components/GameOverScreen';
import TeamSelectionScreen from './components/TeamSelectionScreen';
import MatchSetupScreen from './components/MatchSetupScreen';
import OpeningPlayerSelectionScreen from './components/OpeningPlayerSelectionScreen';
import PlayerSelectionModal from './components/PlayerSelectionModal';

const createFullRoster = (players: string[], team: Team): Player[] => {
  return players.map(name => ({
    name,
    teamShortName: team.shortName,
    runs: 0, balls: 0, wickets: 0, runsConceded: 0, ballsBowled: 0,
  }));
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    phase: GamePhase.SETUP,
    score: 0,
    wickets: 0,
    balls: 0,
    target: DEFAULT_TARGET_RUNS,
    maxBalls: DEFAULT_OVERS * 6,
    commentary: [],
    lastOutcome: null,
    playerTeam: null,
    opponentTeam: null,
    playerRoster: [],
    opponentRoster: [],
    batsmen: [],
    bowlers: [],
    currentBatsmanIndex: 0,
    currentBowlerIndex: 0,
    matchSettings: {
      maxOvers: DEFAULT_OVERS,
      target: DEFAULT_TARGET_RUNS,
      maxWickets: DEFAULT_WICKETS,
      difficulty: DEFAULT_DIFFICULTY,
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleMatchSetup = (settings: MatchSettings) => {
    setGameState(prev => ({
      ...prev,
      phase: GamePhase.START,
      matchSettings: settings,
      target: settings.target,
      maxBalls: settings.maxOvers * 6,
    }));
  };

  const handleMatchStart = (playerTeam: Team, opponentTeam: Team) => {
    setGameState(prev => ({
      ...prev,
      phase: GamePhase.SELECT_OPENERS,
      playerTeam,
      opponentTeam,
      playerRoster: createFullRoster(playerTeam.players, playerTeam),
      opponentRoster: createFullRoster(opponentTeam.players, opponentTeam),
    }));
  };

  const handleOpenersSelected = (openingBatsmen: [Player, Player], openingBowler: Player) => {
    setGameState(prev => ({
      ...prev,
      phase: GamePhase.PLAYING,
      batsmen: openingBatsmen,
      bowlers: [openingBowler],
      currentBatsmanIndex: 0,
      currentBowlerIndex: 0,
      commentary: [{ author: 'system', text: `The match is set! ${prev.playerTeam!.name} need ${prev.target} runs in ${prev.maxBalls} balls to win against ${prev.opponentTeam!.name}!` }],
    }));
  };
  
  const handleNextBatsmanSelected = (batsman: Player) => {
     setGameState(prev => {
        const newBatsmen = [...prev.batsmen, batsman];
        return {
          ...prev,
          phase: GamePhase.PLAYING,
          batsmen: newBatsmen,
          currentBatsmanIndex: newBatsmen.length - 1,
        }
     });
  };

  const handleNextBowlerSelected = (bowler: Player) => {
     setGameState(prev => {
        const existingBowlerIndex = prev.bowlers.findIndex(b => b.name === bowler.name);
        if (existingBowlerIndex !== -1) {
            // Bowler has bowled before, just switch to them
            return { ...prev, phase: GamePhase.PLAYING, currentBowlerIndex: existingBowlerIndex };
        } else {
            // New bowler
            const newBowlers = [...prev.bowlers, bowler];
            return {
                ...prev,
                phase: GamePhase.PLAYING,
                bowlers: newBowlers,
                currentBowlerIndex: newBowlers.length - 1,
            };
        }
     });
  };

  const resetGame = () => {
     setGameState({
      phase: GamePhase.SETUP,
      score: 0,
      wickets: 0,
      balls: 0,
      target: DEFAULT_TARGET_RUNS,
      maxBalls: DEFAULT_OVERS * 6,
      commentary: [],
      lastOutcome: null,
      playerTeam: null,
      opponentTeam: null,
      playerRoster: [],
      opponentRoster: [],
      batsmen: [],
      bowlers: [],
      currentBatsmanIndex: 0,
      currentBowlerIndex: 0,
      matchSettings: {
        maxOvers: DEFAULT_OVERS,
        target: DEFAULT_TARGET_RUNS,
        maxWickets: DEFAULT_WICKETS,
        difficulty: DEFAULT_DIFFICULTY,
      },
    });
  }

  const handlePlay = useCallback(async (action: BattingAction) => {
    if (isLoading || gameState.phase !== GamePhase.PLAYING) return;
    setIsLoading(true);

    try {
      const result = await generatePlayByPlay(gameState, action);

      setGameState(prev => {
        const newScore = prev.score + result.runs;
        const newWickets = prev.wickets + (result.isWicket ? 1 : 0);
        const newBalls = prev.balls + 1;
        
        const newBatsmen = prev.batsmen.map((p, index) => {
          if (index === prev.currentBatsmanIndex) {
            return { ...p, runs: p.runs + result.runs, balls: p.balls + 1 };
          }
          return p;
        });

        const newBowlers = prev.bowlers.map((p, index) => {
          if (index === prev.currentBowlerIndex) {
            const bowler = { ...p, runsConceded: p.runsConceded + result.runs, ballsBowled: p.ballsBowled + 1 };
            if (result.isWicket) {
                bowler.wickets += 1;
            }
            return bowler;
          }
          return p;
        });

        const newCommentary = [ ...prev.commentary, { author: 'ai' as const, text: result.commentary } ];
        
        const isGameOver = newWickets >= prev.matchSettings.maxWickets || newBalls >= prev.maxBalls || newScore >= prev.target;
        
        let newPhase = GamePhase.PLAYING;
        if (isGameOver) {
            newPhase = GamePhase.END;
        } else if (result.isWicket) {
            newPhase = GamePhase.AWAITING_NEXT_BATSMAN;
        } else if (newBalls % 6 === 0 && newBalls > 0) {
            newPhase = GamePhase.AWAITING_NEXT_BOWLER;
        }
        
        let gameResult: 'win' | 'loss' | null = null;
        if(isGameOver){
            gameResult = newScore >= prev.target ? 'win' : 'loss';
        }

        return {
          ...prev,
          score: newScore,
          wickets: newWickets,
          balls: newBalls,
          commentary: newCommentary,
          phase: newPhase,
          lastOutcome: { outcome: result.outcome, runs: result.runs, isWicket: result.isWicket },
          gameResult,
          batsmen: newBatsmen,
          bowlers: newBowlers,
        };
      });
    } catch (error) {
      console.error("Error generating play:", error);
      setGameState(prev => ({
          ...prev,
          commentary: [...prev.commentary, { author: 'system', text: 'An error occurred with the AI. Please try again.' }],
      }));
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, gameState]);

  const availableBatsmen = useMemo(() => 
    gameState.playerRoster.filter(p => !gameState.batsmen.find(b => b.name === p.name)),
    [gameState.playerRoster, gameState.batsmen]
  );
  
  const availableBowlers = useMemo(() =>
    gameState.opponentRoster.filter(p => p.name !== gameState.bowlers[gameState.currentBowlerIndex]?.name),
    [gameState.opponentRoster, gameState.bowlers, gameState.currentBowlerIndex]
  );

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed text-white font-sans" 
      style={{ backgroundImage: "url('https://picsum.photos/seed/cricket/1920/1080')" }}
    >
      <div className="min-h-screen bg-black bg-opacity-70 backdrop-blur-sm flex flex-col items-center justify-center p-4">
        <header className="text-center mb-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-green-400 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            Cricket AI Simulator
          </h1>
          <p className="text-lg md:text-xl text-gray-300">The Ultimate Customizable Cricket Challenge</p>
        </header>

        <div className="w-full max-w-5xl mx-auto">
          {gameState.phase === GamePhase.SETUP && (
            <MatchSetupScreen onSetupComplete={handleMatchSetup} />
          )}

          {gameState.phase === GamePhase.START && (
            <TeamSelectionScreen onMatchStart={handleMatchStart} />
          )}

          {gameState.phase === GamePhase.SELECT_OPENERS && gameState.playerTeam && gameState.opponentTeam && (
            <OpeningPlayerSelectionScreen 
              playerRoster={gameState.playerRoster}
              opponentRoster={gameState.opponentRoster}
              onOpenersSelected={handleOpenersSelected}
            />
          )}

          {gameState.phase === GamePhase.PLAYING && (
            <GameScreen gameState={gameState} onPlay={handlePlay} isLoading={isLoading} />
          )}

          {gameState.phase === GamePhase.AWAITING_NEXT_BATSMAN && (
             <PlayerSelectionModal
                title="Select Next Batsman"
                players={availableBatsmen}
                onSelect={handleNextBatsmanSelected}
             />
          )}

          {gameState.phase === GamePhase.AWAITING_NEXT_BOWLER && (
              <PlayerSelectionModal
                title="Select Next Bowler"
                players={availableBowlers}
                onSelect={handleNextBowlerSelected}
             />
          )}

          {gameState.phase === GamePhase.END && gameState.gameResult && (
             <GameOverScreen 
                result={gameState.gameResult} 
                score={gameState.score} 
                target={gameState.target} 
                playerTeam={gameState.playerTeam}
                onPlayAgain={resetGame} 
             />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
