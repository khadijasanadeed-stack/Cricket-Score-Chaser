

import { GoogleGenAI, Type } from "@google/genai";
import { GameState, BattingAction, GeminiResponse, Difficulty, Player, CommentaryLanguage, FieldingPosition, AIBattingAssistantResponse, MatchSettings, PlayerRole } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        commentary: {
            type: Type.STRING,
            description: 'Exciting, play-by-play cricket commentary for this specific ball. It must be context-aware, mentioning player duels, dropped catches, or how a shot exploited the field. Mention player and team names. Max 2-3 sentences.',
        },
        outcome: {
            type: Type.STRING,
            description: 'A very short summary of the outcome, e.g., "SIX!", "OUT!", "1 WIDE", "2 LEG BYES", "NO BALL + 4".'
        },
        runs: {
            type: Type.INTEGER,
            description: 'Runs scored by the batsman from hitting the ball (0-6). For extras like byes or wides, this should be 0.',
        },
        extras: {
            type: Type.INTEGER,
            description: 'Runs scored from extras. (e.g., 1 for a wide, 1 for a no-ball, or the number of byes/leg-byes run).',
        },
        extraType: {
            type: Type.STRING,
            description: "The type of extra. Must be one of: 'NONE', 'WIDE', 'NO_BALL', 'BYE', 'LEG_BYE'.",
            'enum': ['NONE', 'WIDE', 'NO_BALL', 'BYE', 'LEG_BYE'],
        },
        isWicket: {
            type: Type.BOOLEAN,
            description: 'True if a wicket has fallen, false otherwise. Should be consistent with commentary.',
        },
        isLegalDelivery: {
            type: Type.BOOLEAN,
            description: 'False if it is a Wide or a No Ball, otherwise true. This determines if the ball counts towards the over.',
        },
        event: {
            type: Type.STRING,
            description: "An optional special event that occurred on this ball, if any. Use one of: 'DROPPED_CATCH', 'CLOSE_RUNOUT', 'MILESTONE_50', 'MILESTONE_100', 'CONSECUTIVE_BOUNDARY', 'BOWLER_DOMINANCE', 'BATSMAN_DOMINANCE'. If no special event, this can be omitted or null.",
            'enum': ['DROPPED_CATCH', 'CLOSE_RUNOUT', 'MILESTONE_50', 'MILESTONE_100', 'CONSECUTIVE_BOUNDARY', 'BOWLER_DOMINANCE', 'BATSMAN_DOMINANCE']
        }
    },
    required: ["commentary", "outcome", "runs", "extras", "extraType", "isWicket", "isLegalDelivery"],
};

const battingSuggestionSchema = {
    type: Type.OBJECT,
    properties: {
        suggestedShot: {
            type: Type.STRING,
            description: 'The single best BattingAction to play in this situation.',
            'enum': Object.values(BattingAction),
        },
        reasoning: {
            type: Type.STRING,
            description: 'A concise, expert analysis explaining WHY this is the best shot, considering the field, bowler, and match situation. (Max 2 sentences)',
        }
    },
    required: ["suggestedShot", "reasoning"],
};

const getDifficultyPrompt = (settings: MatchSettings): string => {
    if (settings.difficulty === Difficulty.CUSTOM && settings.customDifficultySettings) {
        const { wicketChance, boundaryChance, dotBallChance } = settings.customDifficultySettings;
        return `This is a Custom difficulty match. You MUST heavily weigh the outcome based on these user-defined probabilities: Wicket Chance: ${wicketChance}%, Boundary/Run Chance: ${boundaryChance}%, Dot Ball Chance: ${dotBallChance}%. A higher percentage makes an event much more likely. For example, if Wicket Chance is 100%, it MUST be a wicket. If it's 0%, it CANNOT be a wicket. Interpret these as strong directives to influence the outcome distribution.`;
    }

    switch (settings.difficulty) {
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

const getLanguageInstructions = (language: CommentaryLanguage): string => {
    switch (language) {
        case CommentaryLanguage.HINDI_URDU:
            return 'Generate the commentary in Hindi/Urdu. Adopt the persona of a famous, energetic commentator like Aakash Chopra or Ramiz Raja. Use their characteristic style and catchphrases. The commentary should be a conversational, broadcast-style mix of Hindi and Urdu (Hinglish), as heard on TV. Use Roman script (not Devanagari). For example: "Aakashvani hai, aur ball hawa mein... aur yeh chakka! Kya khoobsurat shot maara hai batsman ne!" or "Unbelievable scenes! What a strike!". Be dramatic and insightful.';
        case CommentaryLanguage.ENGLISH:
        default:
            return 'Generate the commentary in English.';
    }
};

const getMomentumDescription = (momentum: number): string => {
    if (momentum > 85) return `is in RED-HOT FORM (Momentum: ${momentum}/100), seeing the ball like a football.`;
    if (momentum > 65) return `is in GOOD FORM (Momentum: ${momentum}/100) and looking confident.`;
    if (momentum < 15) return `is ICE COLD (Momentum: ${momentum}/100) and looks completely out of sorts.`;
    if (momentum < 35) return `is STRUGGLING FOR RHYTHM (Momentum: ${momentum}/100).`;
    return `is in NEUTRAL form (Momentum: ${momentum}/100).`;
};

export const generatePlayByPlay = async (gameState: GameState, action: BattingAction, striker: Player, nonStriker: Player, fieldingSetup: FieldingPosition[]): Promise<GeminiResponse> => {
    const runsNeeded = gameState.target - gameState.score;
    const ballsRemaining = gameState.maxBalls - gameState.balls;
    const battingTeam = gameState.playerTeam?.name ?? 'The batting team';
    const bowlingTeam = gameState.opponentTeam?.name ?? 'The bowling team';
    const requiredRunRate = ballsRemaining > 0 ? (runsNeeded / ballsRemaining * 6).toFixed(2) : 'N/A';
    
    const bowler = gameState.bowlers[gameState.currentBowlerIndex];
    const wicketKeeper = gameState.opponentRoster.find(p => p.role === PlayerRole.WICKETKEEPER);
    const difficultyPrompt = getDifficultyPrompt(gameState.matchSettings);
    const languageInstructions = getLanguageInstructions(gameState.matchSettings.commentaryLanguage);

    let recentEvents = "This is the first ball of the over, a fresh start.";
    if (gameState.lastOutcome && gameState.balls % 6 !== 0) {
        const lastComment = gameState.commentary[gameState.commentary.length - 1]?.text;
        recentEvents = `The previous ball was a ${gameState.lastOutcome.outcome}. The commentary was: "${lastComment}". Use this to build a narrative of a duel between batsman and bowler.`;
    }

    const prompt = `
        **Cricket Match Context & Conditions:**
        A high-stakes T20 match is at a critical juncture.
        - **Pitch Condition:** ${gameState.matchSettings.pitchCondition}. This is a key factor.
        - **Match Situation:** ${battingTeam} are chasing a target of ${gameState.target} set by ${bowlingTeam}. They need ${runsNeeded} runs from ${ballsRemaining} balls.
        - **Required Run Rate:** ${requiredRunRate}. The pressure is on.

        **Current State of Play:**
        - **Score:** ${gameState.score}/${gameState.wickets}
        - **Overs:** ${Math.floor(gameState.balls / 6)}.${gameState.balls % 6}
        - **On Strike:** ${striker.name} (${striker.role}) - Batting on ${striker.runs} (${striker.balls} balls).
        - **Bowling:** The formidable ${bowler.name} (${bowler.role}) is bowling. Their figures: ${bowler.wickets} wickets for ${bowler.runsConceded} runs.

        **Player Form & Momentum (CRITICAL FACTOR):**
        - **Striker Momentum:** ${striker.name} ${getMomentumDescription(striker.momentum)}. You MUST weigh the outcome heavily based on this. A high-momentum batsman is far more likely to hit boundaries and play effectively. A low-momentum batsman is prone to mistakes, dot balls, and getting out.
        - **Bowler Momentum:** ${bowler.name} ${getMomentumDescription(bowler.momentum)}. This is equally important. A high-momentum bowler is more likely to bowl a dot ball, an unplayable delivery, or take a wicket. A low-momentum bowler is more likely to be hit for runs or bowl an extra.
        - **The Duel:** The interaction between these two momentum states should define the outcome. An in-form batsman vs an in-form bowler is a legendary clash. An in-form batsman vs a struggling bowler should be one-sided.

        **Wicketkeeper's Role & Impact (NEW):**
        The wicketkeeper for ${bowlingTeam} is ${wicketKeeper?.name ?? 'the keeper'}. Their skill and alertness are crucial.
        - **Stumping Opportunity:** A stumping is a high possibility IF:
            1. The bowler is a **Spinner** with high momentum.
            2. The batsman plays a risky forward shot like **STEP_OUT_AND_DRIVE** and misses the ball.
            - If a stumping occurs, the commentary MUST describe the keeper's quick glovework. The outcome should be "STUMPED!". \`isWicket\` must be true.
        - **Caught Behind / Edges:** An edge resulting in a catch by the keeper is possible, especially IF:
            1. The batsman plays a shot prone to edges like **UPPER_CUT, LATE_CUT, GUIDE_TO_THIRD_MAN, or even a DEFENSIVE_PROD**.
            2. The bowler (especially a Seamer) has high momentum, inducing a mistake.
            - If a catch is taken by the keeper, the commentary MUST mention it, e.g., "Edged and taken! A brilliant catch by the wicketkeeper." The outcome should be "CAUGHT BEHIND!". \`isWicket\` must be true.

        **Recent Events & Player Duel:**
        ${recentEvents}

        **Player Action & Difficulty:**
        The batsman, ${striker.name}, has decided to play a **${action}** shot.
        - **Difficulty Level:** ${gameState.matchSettings.difficulty}. ${difficultyPrompt}

        **Your Task: Generate Dynamic, Expert Commentary & Outcome**
        Act as a world-class cricket commentator. Your commentary must be exciting and insightful. Based on ALL the information above, generate a realistic outcome for this single ball.
        The bowler's role is now more specific ('Seamer' or 'Spinner'). Tailor your commentary accordingly. Mention pace, swing, and seam for Seamers, and turn, flight, and guile for Spinners.


        **SPECIAL ACTION: POWER_PLAY**
        If the action is 'POWER_PLAY', it's an all-or-nothing shot.
        - **The outcome MUST be either a SIX or a WICKET.** No other outcomes are possible.
        - Set 'runs' to 6 and 'extraType' to 'NONE' for a SIX. Set 'runs' to 0 and 'isWicket' to true for a WICKET. 'isLegalDelivery' is always true.
        - **Commentary:** Make it extremely dramatic.

        **1. Strategic Analysis: Fielding vs. Shot Selection (MANDATORY)**
        The outcome and commentary MUST be a logical result of the shot choice versus the fielding setup.
        - **The Field:** The captain has placed fielders at: **${fieldingSetup.join(', ')}**.
        - **Exploit the Gap:** If the shot is a boundary, commentary MUST state which gap was exploited. e.g., "He pierces the gap between Point and Cover!"
        - **Find the Fielder:** If a shot is hit towards a fielder, describe it. An aerial shot is a catch opportunity.
        - **Catch Taken:** If a wicket falls via a catch, commentary MUST name the fielding position of the catcher. e.g., "He's skied it straight to the man at Long On! Taken!"

        **2. Generate Realistic Extras (NEW CAPABILITY):**
        You can now generate extras for added realism.
        - **WIDE:** Bowler bowls too wide. Set \`extraType\`='WIDE', \`extras\`=1 (or more if keeper fumbles for byes), \`runs\`=0, \`isLegalDelivery\`=false. Batsmen can only be out stumped.
        - **NO BALL:** Bowler oversteps. Set \`extraType\`='NO_BALL', \`extras\`=1, \`isLegalDelivery\`=false. Add any runs scored from the bat to the \`runs\` field. Batsmen can only be out via run-out. Mention the upcoming free hit in the commentary.
        - **BYES:** Batsman misses, keeper fumbles, they run. Set \`extraType\`='BYE', \`runs\`=0, \`extras\`=number of byes taken, \`isLegalDelivery\`=true.
        - **LEG BYES:** Hits batsman's body, they run. Set \`extraType\`='LEG_BYE', \`runs\`=0, \`extras\`=number of leg byes taken, \`isLegalDelivery\`=true.
        - **For normal deliveries:** Set \`extraType\`='NONE', \`extras\`=0, \`isLegalDelivery\`=true.

        **3. Introduce Dynamic Events:**
        - **DROPPED_CATCH:** On a risky aerial shot, a fielder can DROP the catch. Describe the fumble. Set \`isWicket\`=false, \`outcome\`="DROPPED!", \`event\`='DROPPED_CATCH'.
        - **CLOSE_RUNOUT:** On a risky single (especially from TAP_AND_RUN), describe a close run-out attempt. If safe, set \`event\`='CLOSE_RUNOUT'.
        - **PLAYER_DUELS:** Use "Recent Events" context. Consecutive boundaries can be a 'BATSMAN_DOMINANCE' event. Consecutive dot balls can be a 'BOWLER_DOMINANCE' event.

        **4. Commentary Guidelines:**
        - **Context is King:** Mention pitch conditions, pressure of the run rate, etc.
        - **Milestones:** Before this ball, the striker was on ${striker.runs}. If this ball's runs take them over 50 or 100, you MUST celebrate it and set the \`event\` to \`'MILESTONE_50'\` or \`'MILESTONE_100'\`.
        - **Language:** ${languageInstructions}
        - **Shot Risk Profiles:**
            - **DEFENSIVE, DEFENSIVE_PROD, NORMAL, NURDLE, YORKER_DEFENSE**: Low risk.
            - **TAP_AND_RUN**: Extremely high chance of a 'CLOSE_RUNOUT' event.
            - **DRIVES, CUTS, FLICK, GUIDE_TO_THIRD_MAN**: Medium risk. Rely on timing. A guide can produce an edge.
            - **AGGRESSIVE, PULL/HOOK**: High risk on the ground.
            - **LOFTED, SLOG SWEEP, HELICOPTER, STEP_OUT_AND_DRIVE**: Very high risk aerial shots. High chance of a catch or a dropped catch. Step out has a stumping risk.
            - **UNORTHODOX (Scoop, Ramp, etc.)**: Highest risk. Perfect for dramatic dropped catches or stumpings.
        
        Return the result strictly in the specified JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: responseSchema,
                temperature: 0.95,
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
            if (parsedResponse.runs === 0 && parsedResponse.extras === 0) {
                 parsedResponse.runs = 1;
                 parsedResponse.extraType = 'NONE';
                 parsedResponse.isLegalDelivery = true;
            }
            if (parsedResponse.outcome.includes("OUT")) parsedResponse.outcome = "1 RUN";
        }
        
        return parsedResponse;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        // Instead of returning a fallback, throw a user-friendly error to be caught by the UI layer.
        if (error instanceof Error && error.message.includes('API key not valid')) {
             throw new Error('AI Service Error: Invalid API key configuration.');
        }
        throw new Error('The AI commentary service is currently unavailable. Please check your connection or try again later.');
    }
};

export const getBattingSuggestion = async (
    gameState: GameState, 
    striker: Player, 
    bowler: Player,
    fieldingSetup: FieldingPosition[]
): Promise<AIBattingAssistantResponse> => {
    const runsNeeded = gameState.target - gameState.score;
    const ballsRemaining = gameState.maxBalls - gameState.balls;
    const battingTeam = gameState.playerTeam?.name ?? 'The batting team';
    
    let customDifficultyContext = '';
    if (gameState.matchSettings.difficulty === Difficulty.CUSTOM && gameState.matchSettings.customDifficultySettings) {
        const { wicketChance, boundaryChance } = gameState.matchSettings.customDifficultySettings;
        customDifficultyContext = `The custom difficulty is set with Wicket Chance: ${wicketChance}% and Boundary/Run Chance: ${boundaryChance}%. If wicket chance is high, suggest safer shots (e.g., DEFENSIVE). If boundary chance is high, you can suggest more aggressive shots (e.g., LOFTED).`
    }


    const prompt = `
        **Role:** You are an elite cricket strategist and batting coach AI.
        **Task:** Analyze the current match situation and suggest the single best batting shot for the striker to play on the next ball. Your decision must be based on a deep, tactical understanding of cricket.

        **Match Context & Conditions:**
        - **Match Situation:** ${battingTeam} are chasing ${gameState.target}. They are ${gameState.score}/${gameState.wickets}. They need ${runsNeeded} runs from ${ballsRemaining} balls.
        - **Pitch Condition:** ${gameState.matchSettings.pitchCondition}. This significantly affects ball behavior.
        - **Difficulty:** ${gameState.matchSettings.difficulty}. On higher difficulties, suggest safer shots. On easier difficulties, suggest more aggressive ones. ${customDifficultyContext}

        **Player Analysis:**
        - **Striker:** ${striker.name} (${striker.role}) is on ${striker.runs} runs from ${striker.balls} balls. Their current momentum is ${striker.momentum}/100.
        - **Bowler:** ${bowler.name} (${bowler.role}) has figures of ${bowler.wickets}/${bowler.runsConceded}. Their current momentum is ${bowler.momentum}/100.
        - **Momentum:** A high momentum player is in-form. Suggest aggressive shots for an in-form batsman against an out-of-form bowler. Suggest defensive shots for a struggling batsman against a threatening bowler.

        **Field Analysis (CRUCIAL):**
        - The fielding setup is: **${fieldingSetup.join(', ')}**.
        - Your reasoning MUST explicitly mention the fielding setup. Identify gaps in the field or areas of weakness to target. For example, "With no man at deep square leg, a PULL_SHOT is a high-percentage option." or "The field is attacking on the off-side, a LEG_GLANCE could exploit the gap behind square."

        **Your Response:**
        Based on all the above data, provide the optimal shot from the available Batting Actions and a short, sharp reason for your choice.
        Your reasoning MUST consider the bowler's specific role (Seamer vs. Spinner). A batsman might play a spinner differently (e.g., using their feet, playing sweep shots) than a seamer (e.g., playing late, watching for swing). Your suggested shot should reflect this tactical nuance.

        Return the result strictly in the specified JSON format.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: battingSuggestionSchema,
                temperature: 0.7,
            },
        });
        
        const jsonText = response.text;
        const parsedResponse = JSON.parse(jsonText) as AIBattingAssistantResponse;

        if (typeof parsedResponse.suggestedShot !== 'string' || typeof parsedResponse.reasoning !== 'string') {
            throw new Error("Invalid JSON structure from batting suggestion API");
        }

        return parsedResponse;
    } catch (error) {
         console.error("Error calling Gemini API for batting suggestion:", error);
        throw new Error('The AI assistant is currently unavailable.');
    }
}