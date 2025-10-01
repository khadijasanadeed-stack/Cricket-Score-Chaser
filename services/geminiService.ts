import { GoogleGenAI, Type } from "@google/genai";
import { GameState, BattingAction, GeminiResponse, Difficulty } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        commentary: {
            type: Type.STRING,
            description: 'Exciting, play-by-play cricket commentary for this specific ball, describing the bowler\'s action, batsman\'s shot, and the result. Mention player and team names. Max 2 sentences.',
        },
        runs: {
            type: Type.INTEGER,
            description: 'Runs scored on this ball (0, 1, 2, 3, 4, 6). Should be consistent with commentary.',
        },
        isWicket: {
            type: Type.BOOLEAN,
            description: 'True if a wicket has fallen, false otherwise. Should be consistent with commentary.',
        },
        outcome: {
            type: Type.STRING,
            description: 'A very short summary of the outcome, e.g., "SIX!", "OUT!", "1 RUN", "DOT BALL", "FOUR!".'
        }
    },
    required: ["commentary", "runs", "isWicket", "outcome"],
};

const getDifficultyInstructions = (difficulty: Difficulty): string => {
    switch (difficulty) {
        case Difficulty.EASY:
            return 'This is an Easy difficulty match. The batsman is in great form. Favor outcomes with runs. You MUST NOT generate a wicket or a 0-run (dot ball) outcome.';
        case Difficulty.HARD:
            return 'This is a Hard difficulty match. The bowler has the upper hand. Generate challenging outcomes. There is a higher risk of a wicket on ANY shot type, even DEFENSIVE can produce a nick or an LBW. Boundaries should be rare.';
        case Difficulty.IMPOSSIBLE:
            return 'This is an Impossible difficulty match. The bowler is world-class and almost unplayable. Generate outcomes that heavily favor the bowler. Wickets should be frequent, and runs extremely hard to come by. Even good shots should find a fielder for a dot ball. Boundaries must be exceptionally rare.';
        case Difficulty.MEDIUM:
        default:
            return 'This is a Medium difficulty match. Maintain a realistic and balanced probability for all outcomes based on the shot type.';
    }
};

export const generatePlayByPlay = async (gameState: GameState, action: BattingAction): Promise<GeminiResponse> => {
    const runsNeeded = gameState.target - gameState.score;
    const ballsRemaining = gameState.maxBalls - gameState.balls;
    const battingTeam = gameState.playerTeam?.name ?? 'The batting team';
    const bowlingTeam = gameState.opponentTeam?.name ?? 'The bowling team';
    
    const batsman = gameState.batsmen[gameState.currentBatsmanIndex];
    const bowler = gameState.bowlers[gameState.currentBowlerIndex];
    const difficultyInstructions = getDifficultyInstructions(gameState.matchSettings.difficulty);

    const prompt = `
        **Cricket Match Situation:**
        A high-stakes T20 match between ${battingTeam} and ${bowlingTeam}.
        - **Team Batting:** ${battingTeam}
        - **Score:** ${gameState.score}/${gameState.wickets}
        - **Overs:** ${Math.floor(gameState.balls / 6)}.${gameState.balls % 6}
        - **Target:** ${gameState.target}
        - **Runs Needed:** ${runsNeeded} from ${ballsRemaining} balls.
        - **Wickets in Hand:** ${gameState.matchSettings.maxWickets - gameState.wickets} (out of ${gameState.matchSettings.maxWickets})
        - **On Strike:** ${batsman.name} (${batsman.runs} runs off ${batsman.balls} balls)
        - **Bowling:** ${bowler.name} (Figures: ${bowler.wickets}/${bowler.runsConceded})

        **Player Action & Difficulty:**
        The batsman, ${batsman.name}, chose a **${action}** shot.
        - **Difficulty Level:** ${gameState.matchSettings.difficulty}. ${difficultyInstructions}

        **Your Task:**
        Act as an expert cricket commentator. Based on the batsman's chosen shot, the player stats, the high-pressure situation, and the difficulty level, generate a realistic and exciting outcome for this single ball.
        The commentary must mention the player names and be consistent with the action.
        - **DEFENSIVE**: Safe shot, unlikely to score runs, very low wicket chance (unless on Hard/Impossible).
        - **NORMAL**: Standard shot, aiming for 1-2 runs.
        - **AGGRESSIVE**: Grounded power shot, aiming for a FOUR, but higher miss/out chance.
        - **LOFTED**: Aerial shot, aiming for a SIX, but highest risk of being caught out by ${bowler.name}.
        - **UPPER CUT**: Risky shot over the keeper. High chance of an edge/out, but can go for four/six.
        - **SWEEP**: Good against spinners to find gaps, but risk of LBW/top edge.
        Return the result in a JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: responseSchema,
                temperature: 0.9,
            },
        });

        const jsonText = response.text;
        const parsedResponse = JSON.parse(jsonText) as GeminiResponse;

        // Basic validation
        if (typeof parsedResponse.commentary !== 'string' || 
            typeof parsedResponse.runs !== 'number' || 
            typeof parsedResponse.isWicket !== 'boolean' ||
            typeof parsedResponse.outcome !== 'string') {
            throw new Error("Invalid JSON structure from API");
        }
        
        // Adhere to difficulty rules if AI fails to
        if (gameState.matchSettings.difficulty === Difficulty.EASY) {
            if (parsedResponse.isWicket) parsedResponse.isWicket = false;
            if (parsedResponse.runs === 0) parsedResponse.runs = 1;
            if (parsedResponse.outcome.includes("OUT")) parsedResponse.outcome = "1 RUN";
        }
        
        return parsedResponse;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        // Fallback in case of API error
        return {
            commentary: "There seems to be a disturbance on the field... the umpire is checking... Looks like a technical issue.",
            runs: 0,
            isWicket: false,
            outcome: "Hold",
        };
    }
};
