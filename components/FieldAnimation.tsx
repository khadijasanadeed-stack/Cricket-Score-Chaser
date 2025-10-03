
import React, { useState, useEffect, useMemo } from 'react';
import { LastOutcome } from '../types';
import Field from './Field';

interface FieldAnimationProps {
  lastOutcome: LastOutcome | null;
}

// Define animation paths
const getAnimationPath = (outcome: LastOutcome) => {
    // start position (striker's end)
    const startX = 480;
    const startY = 275;

    let endX = startX;
    let endY = startY;
    let pathType = 'line';
    let duration = 1.5;

    if (outcome.isWicket) {
        endX = 400;
        endY = 275; // To a fielder or stumps
        duration = 0.8;
    } else {
        switch (outcome.runs) {
            case 6:
                endX = [50, 400, 750][Math.floor(Math.random() * 3)];
                endY = 50;
                pathType = 'arc';
                duration = 2.0;
                break;
            case 4:
                endX = Math.random() > 0.5 ? 20 : 780;
                endY = 275 + (Math.random() * 100 - 50);
                duration = 1.5;
                break;
            case 3:
            case 2:
                endX = 400 + (Math.random() * 300 - 150);
                endY = 275 + (Math.random() * 200 - 100);
                duration = 1.2;
                break;
            case 1:
                endX = 400 + (Math.random() * 100 - 50);
                endY = 275 + (Math.random() * 100 - 50);
                duration = 1.0;
                break;
            case 0:
            default:
                endX = 450;
                endY = 260;
                duration = 0.8;
                break;
        }
    }
    
    const controlX = startX + (endX - startX) / 2;
    const controlY = startY < endY ? startY - 150 : startY + 150;

    return {
        path: pathType === 'arc'
            ? `M${startX},${startY} Q${controlX},${controlY} ${endX},${endY}`
            : `M${startX},${startY} L${endX},${endY}`,
        duration: `${duration}s`,
    };
};


const FieldAnimation: React.FC<FieldAnimationProps> = ({ lastOutcome }) => {
    const [animationKey, setAnimationKey] = useState(0);
    
    const animation = useMemo(() => {
        if (!lastOutcome) return null;
        return getAnimationPath(lastOutcome);
    }, [lastOutcome, animationKey]); // Re-calculate when key changes too

    useEffect(() => {
        if (lastOutcome) {
            // Use a key to re-trigger the animation even if the outcome is the same (e.g., two dot balls in a row)
            setAnimationKey(prev => prev + 1);
        }
    }, [lastOutcome]);

    return (
        <div className="relative w-full h-full bg-gray-900/70 rounded-lg p-2 border border-gray-700 flex items-center justify-center overflow-hidden">
             <div className="absolute inset-2">
                <Field />
            </div>
            {animation && (
                <svg
                    key={animationKey}
                    viewBox="0 0 800 550"
                    className="absolute inset-2 z-10 overflow-visible"
                >
                    <defs>
                        <radialGradient id="ballGradient" cx="0.5" cy="0.5" r="0.5">
                            <stop offset="0%" stopColor="#FFFF00" />
                            <stop offset="100%" stopColor="#B8860B" />
                        </radialGradient>
                    </defs>

                    <path
                        d={animation.path}
                        id={`path-${animationKey}`}
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.5)"
                        strokeWidth="2"
                        strokeDasharray="5"
                    >
                         <animate
                            attributeName="stroke-dashoffset"
                            from="1000"
                            to="0"
                            dur={animation.duration}
                            fill="freeze"
                            begin="0s"
                        />
                    </path>
                    <circle cx="0" cy="0" r="8" fill="url(#ballGradient)">
                        <animateMotion
                            dur={animation.duration}
                            fill="freeze"
                            begin="0s"
                        >
                            <mpath href={`#path-${animationKey}`} />
                        </animateMotion>
                    </circle>
                </svg>
            )}
            {!lastOutcome && (
                <div className="z-20 text-center">
                    <h3 className="text-xl font-bold text-gray-300">Awaiting Shot...</h3>
                    <p className="text-gray-400">The field is set.</p>
                </div>
            )}
        </div>
    );
};

export default FieldAnimation;
