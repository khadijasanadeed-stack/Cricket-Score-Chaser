import React from 'react';

interface CoinProps {
  tossing: boolean;
  result: 'Heads' | 'Tails';
}

const Coin: React.FC<CoinProps> = ({ tossing, result }) => {
  const animationClass = tossing ? 'animate-flip' : '';
  const resultClass = result === 'Heads' ? 'show-heads' : 'show-tails';

  return (
    <div className="w-32 h-32 perspective-1000">
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .coin-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 1s;
        }
        .animate-flip .coin-inner {
          animation: flip 2s ease-out forwards;
        }
        .coin-face {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 1.5rem;
          font-weight: bold;
          color: #855b0a;
          text-shadow: 0 1px 1px rgba(0,0,0,0.2);
        }
        .heads {
          background: linear-gradient(135deg, #fef08a, #facc15, #eab308);
          border: 5px solid #ca8a04;
        }
        .tails {
          background: linear-gradient(135deg, #fef08a, #facc15, #eab308);
          border: 5px solid #ca8a04;
          transform: rotateY(180deg);
        }
        .show-heads .coin-inner { transform: rotateY(0deg); }
        .show-tails .coin-inner { transform: rotateY(1800deg); } /* spin multiple times to land on tails */

        @keyframes flip {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(1800deg); } /* spin 5 times */
        }
      `}</style>
      <div className={`coin-inner ${animationClass} ${!tossing ? resultClass : ''}`}>
        <div className="coin-face heads">
          HEADS
        </div>
        <div className="coin-face tails">
          TAILS
        </div>
      </div>
    </div>
  );
};

export default Coin;