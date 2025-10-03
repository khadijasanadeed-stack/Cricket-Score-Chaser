
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { GameScreen } from './components/GameScreen';
// Fix: Imported the missing 'FieldingPosition' type.
import { GameState, GamePhase, BattingAction, Team, MatchSettings, Player, Difficulty, PlayerRole, CommentaryLanguage, PitchCondition, SavedGame, FieldingPosition, LastOutcome } from './types';
import { DEFAULT_OVERS, DEFAULT_TARGET_RUNS, DEFAULT_WICKETS, DEFAULT_DIFFICULTY, DEFAULT_COMMENTARY_LANGUAGE, DEFAULT_PITCH_CONDITION, MAX_SAVE_SLOTS } from './constants';
import { generatePlayByPlay } from './services/geminiService';
import GameOverScreen from './components/GameOverScreen';
import TeamSelectionScreen from './components/TeamSelectionScreen';
import MatchSetupScreen from './components/MatchSetupScreen';
import OpeningPlayerSelectionScreen from './components/OpeningPlayerSelectionScreen';
import PlayerSelectionModal from './components/PlayerSelectionModal';
import CreateTeamScreen from './components/CreateTeamScreen';
import { playerPool } from './playerPool';
import SaveGameModal from './components/SaveGameModal';
import LoadGameScreen from './components/LoadGameScreen';

const CUSTOM_TEAMS_KEY = 'cricketCustomTeams';
const CRICKET_SAVE_GAMES_KEY = 'cricketSaveGames';

const DEFAULT_FIELDING_SETUP: FieldingPosition[] = [
  FieldingPosition.LONG_ON,
  FieldingPosition.LONG_OFF,
  FieldingPosition.DEEP_MIDWICKET,
  FieldingPosition.DEEP_SQUARE_LEG,
  FieldingPosition.THIRD_MAN,
  FieldingPosition.FINE_LEG,
  FieldingPosition.COVER,
  FieldingPosition.POINT,
  FieldingPosition.MID_ON,
];


const createFullRoster = (players: { name: string; role: PlayerRole }[], team: Team): Player[] => {
  return players.map(player => ({
    name: player.name,
    role: player.role,
    teamShortName: team.shortName,
    runs: 0, balls: 0, wickets: 0, runsConceded: 0, ballsBowled: 0,
    momentum: 50, // All players start with neutral momentum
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
    strikerIndex: 0,
    nonStrikerIndex: 1,
    currentBowlerIndex: 0,
    matchSettings: {
      maxOvers: DEFAULT_OVERS,
      target: DEFAULT_TARGET_RUNS,
      maxWickets: DEFAULT_WICKETS,
      difficulty: DEFAULT_DIFFICULTY,
      commentaryLanguage: DEFAULT_COMMENTARY_LANGUAGE,
      pitchCondition: DEFAULT_PITCH_CONDITION,
    },
    fieldingSetup: [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [areSfxEnabled, setAreSfxEnabled] = useState(true);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string | null>(null);
  const [customTeams, setCustomTeams] = useState<Team[]>([]);
  const [savedGames, setSavedGames] = useState<SavedGame[]>([]);
  const [isPowerPlayAvailable, setIsPowerPlayAvailable] = useState(false);


  useEffect(() => {
    // Check for saved games and custom teams on initial load
    try {
        if (typeof window.localStorage !== 'undefined') {
            const savedGamesJSON = localStorage.getItem(CRICKET_SAVE_GAMES_KEY);
            if (savedGamesJSON) {
                setSavedGames(JSON.parse(savedGamesJSON));
            }

            const savedTeamsJSON = localStorage.getItem(CUSTOM_TEAMS_KEY);
            if (savedTeamsJSON) {
                setCustomTeams(JSON.parse(savedTeamsJSON));
            }
        }
    } catch (error) {
        console.error("Could not access localStorage:", error);
    }
  }, []);

  useEffect(() => {
    const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        if (availableVoices.length > 0) {
            setVoices(availableVoices);
            // Set a default voice if none is selected
            if (!selectedVoiceURI) {
                // Prefer a Google US English voice if available, otherwise the first one
                const defaultVoice = availableVoices.find(v => v.name === 'Google US English') || availableVoices.find(v => v.lang.startsWith('en')) || availableVoices[0];
                if (defaultVoice) {
                    setSelectedVoiceURI(defaultVoice.voiceURI);
                }
            }
        }
    };

    // The 'voiceschanged' event is fired when the list of voices is ready
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices(); // Also call it directly in case voices are already loaded

    return () => {
        window.speechSynthesis.onvoiceschanged = null;
    };
  }, []); // Run only once on mount

  useEffect(() => {
    if (!isVoiceEnabled || voices.length === 0) return;

    const lastMessage = gameState.commentary[gameState.commentary.length - 1];
    if (lastMessage && lastMessage.author === 'ai') {
        const synth = window.speechSynthesis;
        synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(lastMessage.text);
        utterance.rate = 1.05;

        let voiceToUse: SpeechSynthesisVoice | undefined;

        // If language is Hindi/Urdu, try to find the best available native voice.
        if (gameState.matchSettings.commentaryLanguage === CommentaryLanguage.HINDI_URDU) {
            const hindiVoices = voices.filter(v => v.lang === 'hi-IN');
            const urduVoices = voices.filter(v => v.lang === 'ur-PK');

            // Prioritize Google voices, then Microsoft, then any other native voice.
            voiceToUse =
                hindiVoices.find(v => v.name.toLowerCase().includes('google')) ||
                urduVoices.find(v => v.name.toLowerCase().includes('google')) ||
                hindiVoices.find(v => v.name.toLowerCase().includes('microsoft')) ||
                urduVoices.find(v => v.name.toLowerCase().includes('microsoft')) ||
                hindiVoices[0] ||
                urduVoices[0];
        }
        
        // If no specific voice is found (or if language is English), fall back to the user's selected voice.
        if (!voiceToUse) {
          voiceToUse = voices.find(v => v.voiceURI === selectedVoiceURI);
        }

        // Set the voice for the utterance.
        if (voiceToUse) {
            utterance.voice = voiceToUse;
        } else {
            console.warn("Selected voice not found, or no suitable language voice available. Using browser default.");
        }
        
        synth.speak(utterance);
    }

    // Cleanup on component unmount
    return () => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    }
  }, [gameState.commentary, isVoiceEnabled, voices, selectedVoiceURI, gameState.matchSettings.commentaryLanguage]);

  // Effect to manage Power Play availability
  useEffect(() => {
    if (!gameState.lastOutcome) return;

    // A boundary was hit (off the bat), and no wicket fell
    const isBoundary = gameState.lastOutcome.runs === 4 || gameState.lastOutcome.runs === 6;
    if (isBoundary && !gameState.lastOutcome.isWicket) {
        setIsPowerPlayAvailable(true);
    } else {
        // Any other outcome (run, dot, wicket, extras) disables the Power Play for the next ball
        setIsPowerPlayAvailable(false);
    }

  }, [gameState.lastOutcome]);

  const showNotification = (message: string, type: 'success' | 'error', duration = 3000) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), duration);
  };

  const handleToggleVoice = useCallback(() => {
      setIsVoiceEnabled(prev => {
          if (prev) { // If it was enabled and is now being disabled
              window.speechSynthesis.cancel();
          }
          return !prev;
      });
  }, []);

  const handleToggleSfx = useCallback(() => {
    setAreSfxEnabled(prev => !prev);
  }, []);

  // --- Save / Load Handlers ---

  const handleInitiateSave = useCallback(() => {
    setGameState(prev => ({ ...prev, phase: GamePhase.SAVING_GAME }));
  }, []);

  const handlePerformSave = useCallback((name: string, idToOverwrite?: string) => {
    if (typeof window.localStorage === 'undefined') {
        showNotification('Error: Local Storage is not available in this browser.', 'error');
        return;
    }
    try {
      const summary = `${gameState.playerTeam?.shortName} ${gameState.score}/${gameState.wickets} vs ${gameState.opponentTeam?.shortName}`;
      const newSave: SavedGame = {
        id: idToOverwrite || Date.now().toString(),
        name,
        timestamp: Date.now(),
        summary,
        gameState: { ...gameState, phase: GamePhase.PLAYING }, // Ensure loaded game is in playing state
      };

      let updatedSaves: SavedGame[];
      if (idToOverwrite) {
        updatedSaves = savedGames.map(s => s.id === idToOverwrite ? newSave : s);
      } else {
        updatedSaves = [...savedGames, newSave];
      }
      
      localStorage.setItem(CRICKET_SAVE_GAMES_KEY, JSON.stringify(updatedSaves));
      setSavedGames(updatedSaves);
      setGameState(prev => ({ ...prev, phase: GamePhase.PLAYING }));
      showNotification(`Game "${name}" saved!`, 'success');
    } catch (error) {
      console.error("Failed to save game:", error);
      showNotification('Error: Could not save game.', 'error');
    }
  }, [gameState, savedGames]);

  const handleInitiateLoad = useCallback(() => {
    setGameState(prev => ({...prev, phase: GamePhase.LOADING_GAME}));
  }, []);

  const handlePerformLoad = useCallback((id: string) => {
    const gameToLoad = savedGames.find(s => s.id === id);
    if (gameToLoad) {
      setGameState(gameToLoad.gameState);
      setIsPowerPlayAvailable(false); // Reset on load
      showNotification(`Game "${gameToLoad.name}" loaded successfully!`, 'success');
    } else {
      showNotification('Could not find the selected game to load.', 'error');
      setGameState(prev => ({...prev, phase: GamePhase.SETUP})); // Go back to setup
    }
  }, [savedGames]);
  
  const handleDeleteSave = useCallback((id: string) => {
    try {
      const updatedSaves = savedGames.filter(s => s.id !== id);
      localStorage.setItem(CRICKET_SAVE_GAMES_KEY, JSON.stringify(updatedSaves));
      setSavedGames(updatedSaves);
      showNotification('Saved game deleted.', 'success');
    } catch (error) {
      console.error("Failed to delete game:", error);
      showNotification('Error deleting saved game.', 'error');
    }
  }, [savedGames]);

  const handleCancelSaveLoad = useCallback(() => {
     setGameState(prev => {
        // Return to SETUP if the game hasn't really started, otherwise return to PLAYING
        const previousPhase = prev.balls > 0 ? GamePhase.PLAYING : GamePhase.SETUP;
        return { ...prev, phase: previousPhase };
     });
  }, []);


  // --- Game Flow Handlers ---

  const handleMatchSetup = (settings: Omit<MatchSettings, 'pitchCondition'>) => {
    const pitchConditions = Object.values(PitchCondition);
    const randomPitchCondition = pitchConditions[Math.floor(Math.random() * pitchConditions.length)];
    
    setGameState(prev => ({
      ...prev,
      phase: GamePhase.START,
      matchSettings: {
        ...settings,
        pitchCondition: randomPitchCondition,
      },
      target: settings.target,
      maxBalls: settings.maxOvers * 6,
    }));
  };

  const handleGoToCreateTeam = () => {
    setGameState(prev => ({ ...prev, phase: GamePhase.CREATE_TEAM }));
  };

  const handleCancelCreateTeam = () => {
    setGameState(prev => ({...prev, phase: GamePhase.START }));
  }

  const handleTeamCreated = (newTeam: Team, shouldSave: boolean) => {
    let updatedTeams = customTeams;
    if (shouldSave) {
        updatedTeams = [...customTeams.filter(t => t.name !== newTeam.name), newTeam];
        setCustomTeams(updatedTeams);
        try {
            localStorage.setItem(CUSTOM_TEAMS_KEY, JSON.stringify(updatedTeams));
            showNotification('Custom team saved!', 'success');
        } catch (error) {
            console.error("Failed to save custom team:", error);
            showNotification('Failed to save custom team.', 'error');
        }
    }

    setGameState(prev => ({
        ...prev,
        phase: GamePhase.START,
        playerTeam: newTeam, // Auto-select the new team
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
      strikerIndex: 0,
      nonStrikerIndex: 1,
      currentBowlerIndex: 0,
      commentary: [{ author: 'system', text: `The match is set! The pitch looks ${prev.matchSettings.pitchCondition}. ${prev.playerTeam!.name} need ${prev.target} runs in ${prev.maxBalls} balls to win against ${prev.opponentTeam!.name}!` }],
      fieldingSetup: DEFAULT_FIELDING_SETUP,
    }));
  };
  
  const handleNextBatsmanSelected = (batsman: Player) => {
     setGameState(prev => {
        const newBatsmen = [...prev.batsmen, batsman];
        return {
          ...prev,
          phase: GamePhase.PLAYING,
          batsmen: newBatsmen,
          strikerIndex: newBatsmen.length - 1,
        }
     });
     setIsPowerPlayAvailable(false); // Reset on new batsman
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
     setIsPowerPlayAvailable(false);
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
      strikerIndex: 0,
      nonStrikerIndex: 1,
      currentBowlerIndex: 0,
      matchSettings: {
        maxOvers: DEFAULT_OVERS,
        target: DEFAULT_TARGET_RUNS,
        maxWickets: DEFAULT_WICKETS,
        difficulty: DEFAULT_DIFFICULTY,
        commentaryLanguage: DEFAULT_COMMENTARY_LANGUAGE,
        pitchCondition: DEFAULT_PITCH_CONDITION,
      },
      fieldingSetup: [],
    });
  }

  const handlePlay = useCallback(async (action: BattingAction) => {
    if (isLoading || gameState.phase !== GamePhase.PLAYING) return;
    setIsLoading(true);

    try {
      const striker = gameState.batsmen[gameState.strikerIndex];
      const nonStriker = gameState.batsmen[gameState.nonStrikerIndex];
      const currentBowler = gameState.bowlers[gameState.currentBowlerIndex];
      const result = await generatePlayByPlay(gameState, action, striker, nonStriker, gameState.fieldingSetup);

      setGameState(prev => {
        const clampMomentum = (value: number) => Math.max(0, Math.min(100, value));
        const totalRunsOnBall = result.runs + result.extras;
        const newScore = prev.score + totalRunsOnBall;
        const newWickets = prev.wickets + (result.isWicket ? 1 : 0);
        const newBalls = prev.balls + (result.isLegalDelivery ? 1 : 0);
        
        const newBatsmen = prev.batsmen.map((p, index) => {
          if (index === prev.strikerIndex) {
            const updatedBatsman = { ...p, runs: p.runs + result.runs };
            if (result.isLegalDelivery) {
                updatedBatsman.balls += 1;
            }
            
            let momentumChange = 0;
            if (result.isWicket) {
                momentumChange = -100; // Reset
            } else {
                if (result.runs === 6) momentumChange = 15;
                else if (result.runs === 4) momentumChange = 10;
                else if (result.runs > 0) momentumChange = result.runs * 2;
                else if (result.isLegalDelivery) momentumChange = -5; // Dot ball
            }
            updatedBatsman.momentum = clampMomentum(p.momentum + momentumChange);

            return updatedBatsman;
          }
          return p;
        });

        const newBowlers = prev.bowlers.map((p, index) => {
          if (index === prev.currentBowlerIndex) {
            let runsAgainstBowler = result.runs;
            if (result.extraType === 'WIDE' || result.extraType === 'NO_BALL') {
                runsAgainstBowler += result.extras;
            }

            const updatedBowler = { ...p, runsConceded: p.runsConceded + runsAgainstBowler };
             if (result.isLegalDelivery) {
                updatedBowler.ballsBowled += 1;
            }
            if (result.isWicket) {
                updatedBowler.wickets += 1;
            }

            let momentumChange = 0;
            if (result.isWicket) {
                momentumChange = 20;
            } else {
                if (result.runs === 6) momentumChange = -15;
                else if (result.runs === 4) momentumChange = -10;
                else if (result.runs > 0) momentumChange = result.runs * -1;
                
                if (result.extraType === 'WIDE' || result.extraType === 'NO_BALL') {
                    momentumChange -= 3;
                }
                if (result.isLegalDelivery && result.runs === 0 && result.extras === 0) {
                    momentumChange = 8; // Dot ball
                }
            }
            updatedBowler.momentum = clampMomentum(p.momentum + momentumChange);

            return updatedBowler;
          }
          return p;
        });

        // Sync momentum changes back to the master rosters
        const updatedStriker = newBatsmen[prev.strikerIndex];
        const newPlayerRoster = prev.playerRoster.map(p => p.name === updatedStriker.name ? updatedStriker : p);

        const updatedBowler = newBowlers[prev.currentBowlerIndex];
        const newOpponentRoster = prev.opponentRoster.map(p => p.name === updatedBowler.name ? updatedBowler : p);


        const newCommentary = [ ...prev.commentary, { author: 'ai' as const, text: result.commentary } ];
        
        const isGameOver = newWickets >= prev.matchSettings.maxWickets || newBalls >= prev.maxBalls || newScore >= prev.target;
        
        let newPhase = GamePhase.PLAYING;
        if (isGameOver) {
            newPhase = GamePhase.END;
        } else if (result.isWicket) {
            newPhase = GamePhase.AWAITING_NEXT_BATSMAN;
        } else if (result.isLegalDelivery && newBalls % 6 === 0 && newBalls > 0) { // New over only on legal delivery
            newPhase = GamePhase.AWAITING_NEXT_BOWLER;
        }
        
        let gameResult: 'win' | 'loss' | null = null;
        if(isGameOver){
            gameResult = newScore >= prev.target ? 'win' : 'loss';
        }

        // Strike Rotation Logic
        let { strikerIndex, nonStrikerIndex } = prev;
        const isOverEnd = result.isLegalDelivery && newBalls > 0 && newBalls % 6 === 0;

        let runsForRotation = 0;
        if (result.extraType === 'BYE' || result.extraType === 'LEG_BYE') {
            runsForRotation = result.extras;
        } else if (result.extraType === 'NONE' || result.extraType === 'NO_BALL') {
            runsForRotation = result.runs;
        }
        // For Wides, strike only rotates if the byes taken are odd.
        if (result.extraType === 'WIDE') {
             runsForRotation = result.extras - 1; // 1 run for the wide, rest are byes
        }

        const isOddRun = runsForRotation % 2 !== 0;

        if (isOddRun !== isOverEnd) { // XOR logic ensures correct rotation
            [strikerIndex, nonStrikerIndex] = [nonStrikerIndex, strikerIndex];
        }

        const newLastOutcome: LastOutcome = {
            outcome: result.outcome,
            runs: result.runs, // runs off the bat
            extras: result.extras,
            isWicket: result.isWicket,
        };

        return {
          ...prev,
          score: newScore,
          wickets: newWickets,
          balls: newBalls,
          commentary: newCommentary,
          phase: newPhase,
          lastOutcome: newLastOutcome,
          gameResult,
          batsmen: newBatsmen,
          bowlers: newBowlers,
          playerRoster: newPlayerRoster,
          opponentRoster: newOpponentRoster,
          strikerIndex,
          nonStrikerIndex,
        };
      });
    } catch (error) {
      console.error("Error generating play:", error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred with the AI. Please try again.';
      setGameState(prev => ({
          ...prev,
          commentary: [...prev.commentary, { author: 'system', text: errorMessage }],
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
  
  const striker = gameState.batsmen[gameState.strikerIndex] ?? null;
  const nonStriker = gameState.batsmen[gameState.nonStrikerIndex] ?? null;
  const bowler = gameState.bowlers[gameState.currentBowlerIndex] ?? null;

  return (
    <div className="min-h-screen text-white">
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <header className="text-center mb-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 py-2">
            Cricket AI Simulator
          </h1>
          <p className="text-lg md:text-xl text-gray-400">The Ultimate Customizable Cricket Challenge</p>
        </header>

        <div className="w-full max-w-5xl mx-auto">
          {gameState.phase === GamePhase.SETUP && (
            <MatchSetupScreen 
                onSetupComplete={handleMatchSetup} 
                onLoadGame={handleInitiateLoad}
                hasSavedGames={savedGames.length > 0}
                voices={voices}
                selectedVoiceURI={selectedVoiceURI}
                onVoiceChange={setSelectedVoiceURI}
                notification={notification}
            />
          )}

          {gameState.phase === GamePhase.LOADING_GAME && (
            <LoadGameScreen 
              savedGames={savedGames}
              onLoad={handlePerformLoad}
              onDelete={handleDeleteSave}
              onCancel={handleCancelSaveLoad}
            />
          )}

          {gameState.phase === GamePhase.START && (
             <TeamSelectionScreen 
                onMatchStart={handleMatchStart} 
                customTeams={customTeams}
                onGoToCreateTeam={handleGoToCreateTeam}
                playerTeam={gameState.playerTeam}
            />
          )}

          {gameState.phase === GamePhase.CREATE_TEAM && (
            <CreateTeamScreen
                playerPool={playerPool}
                onTeamCreated={handleTeamCreated}
                onCancel={handleCancelCreateTeam}
            />
          )}

          {gameState.phase === GamePhase.SELECT_OPENERS && gameState.playerTeam && gameState.opponentTeam && (
            <OpeningPlayerSelectionScreen 
              playerRoster={gameState.playerRoster}
              opponentRoster={gameState.opponentRoster}
              onOpenersSelected={handleOpenersSelected}
            />
          )}

          {(gameState.phase === GamePhase.PLAYING || gameState.phase === GamePhase.AWAITING_NEXT_BATSMAN || gameState.phase === GamePhase.AWAITING_NEXT_BOWLER) && (
            <GameScreen 
              gameState={gameState} 
              onPlay={handlePlay} 
              isLoading={isLoading} 
              isVoiceEnabled={isVoiceEnabled}
              onToggleVoice={handleToggleVoice}
              areSfxEnabled={areSfxEnabled}
              onToggleSfx={handleToggleSfx}
              striker={striker}
              nonStriker={nonStriker}
              currentBowler={bowler}
              onSaveGame={handleInitiateSave}
              notification={notification}
              isPowerPlayAvailable={isPowerPlayAvailable}
            />
          )}

          {gameState.phase === GamePhase.SAVING_GAME && (
            <SaveGameModal 
              savedGames={savedGames}
              onSave={handlePerformSave}
              onCancel={handleCancelSaveLoad}
              maxSlots={MAX_SAVE_SLOTS}
            />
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
