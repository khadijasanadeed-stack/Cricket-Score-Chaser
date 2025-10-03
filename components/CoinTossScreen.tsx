import React, { useState, useEffect } from 'react';
import { Team } from '../types';
import { TeamLogo } from './TeamLogo';
import Coin from './Coin';

interface CoinTossScreenProps {
    playerTeam: Team;
    opponentTeam: Team;
    onTossComplete: () => void;
}

type TossStep = 'initial' | 'tossing' | 'result' | 'decision' | 'explanation';

const CoinTossScreen: React.FC<CoinTossScreenProps> = ({ playerTeam, opponentTeam, onTossComplete }) => {
    const [step, setStep] = useState<TossStep>('initial');
    const [tossResult, setTossResult] = useState<'Heads' | 'Tails'>('Heads');
    const [winner, setWinner] = useState<'player' | 'opponent' | null>(null);
    const [message, setMessage] = useState('');

    const handleToss = () => {
        setStep('tossing');
        const result: 'Heads' | 'Tails' = Math.random() < 0.5 ? 'Heads' : 'Tails';
        const tossWinner: 'player' | 'opponent' = Math.random() < 0.5 ? 'player' : 'opponent';

        setTimeout(() => {
            setTossResult(result);
            setWinner(tossWinner);
            setStep('result');
        }, 2500);
    };

    useEffect(() => {
        if (step === 'result' && winner) {
            const winnerName = winner === 'player' ? 'You' : opponentTeam.name;
            setMessage(`${tossResult}! ${winnerName} won the toss.`);
            setTimeout(() => setStep('decision'), 2000);
        }
    }, [step, winner, tossResult, opponentTeam.name]);
    
    const handlePlayerChoice = (choice: 'Bat' | 'Bowl') => {
        if (choice === 'Bowl') {
            setMessage(`You've chosen to bowl. Let's get ready to chase!`);
        } else {
            setMessage(`In 'Chase Mode', the opponent bats first to set the target. You'll get your chance to bat soon! Let's bowl.`);
        }
        setStep('explanation');
    };
    
    const handleOpponentChoice = () => {
        setMessage(`${opponentTeam.name} has elected to BAT first.`);
        setStep('explanation');
    };

    useEffect(() => {
        if (step === 'decision' && winner === 'opponent') {
            setTimeout(handleOpponentChoice, 1500);
        }
    }, [step, winner]);


    const renderContent = () => {
        switch (step) {
            case 'initial':
                return (
                    <button onClick={handleToss} className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-10 rounded-lg text-2xl transition-all transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50">
                        Toss Coin
                    </button>
                );
            case 'tossing':
                 return <Coin tossing={true} result={tossResult} />;
            case 'result':
            case 'decision':
                 return (
                    <div>
                        <Coin tossing={false} result={tossResult} />
                        <p className="mt-4 text-2xl font-semibold animate-pulse">{message}</p>
                        {winner === 'opponent' && step === 'decision' && <p className="text-lg text-slate-400">They are making their decision...</p>}
                    </div>
                );
            case 'explanation':
                 return (
                    <div>
                        <p className="text-2xl font-semibold mb-6">{message}</p>
                        <button onClick={onTossComplete} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-8 rounded-lg text-xl">
                           Continue to Match
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="p-4 sm:p-8 bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-lg max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">The Coin Toss</h2>
            <div className="flex justify-around items-center mb-8">
                <div className="flex flex-col items-center">
                    <TeamLogo logo={playerTeam.logo} teamName={playerTeam.name} className="w-24 h-24 mb-2" />
                    <p className="font-semibold text-lg">{playerTeam.name}</p>
                    <p className="text-sm text-slate-400">Your Captain</p>
                </div>
                <div className="text-4xl font-bold text-slate-500">VS</div>
                <div className="flex flex-col items-center">
                    <TeamLogo logo={opponentTeam.logo} teamName={opponentTeam.name} className="w-24 h-24 mb-2" />
                    <p className="font-semibold text-lg">{opponentTeam.name}</p>
                    <p className="text-sm text-slate-400">Opponent Captain</p>
                </div>
            </div>
            
            <div className="min-h-[200px] flex flex-col items-center justify-center p-4 bg-slate-900/50 rounded-lg">
                {step === 'decision' && winner === 'player' ? (
                    <div>
                         <p className="text-2xl font-semibold mb-6">{message}</p>
                         <p className="text-lg text-slate-300 mb-4">What is your call?</p>
                         <div className="flex gap-4 justify-center">
                            <button onClick={() => handlePlayerChoice('Bat')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-lg text-xl">Bat</button>
                            <button onClick={() => handlePlayerChoice('Bowl')} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-8 rounded-lg text-xl">Bowl</button>
                         </div>
                    </div>
                ) : (
                    renderContent()
                )}
            </div>
        </div>
    );
};

export default CoinTossScreen;