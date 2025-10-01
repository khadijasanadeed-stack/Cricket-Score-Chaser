
import React, { useEffect, useRef } from 'react';
import { CommentaryMessage } from '../types';

interface CommentaryFeedProps {
  commentary: CommentaryMessage[];
}

const CommentaryFeed: React.FC<CommentaryFeedProps> = ({ commentary }) => {
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [commentary]);

  return (
    <div className="bg-gray-900/70 rounded-lg p-4 h-full flex flex-col border border-gray-700">
      <h2 className="text-xl font-bold text-green-400 mb-2 border-b-2 border-green-500 pb-2">Live Commentary</h2>
      <div ref={feedRef} className="flex-grow overflow-y-auto pr-2">
        {commentary.map((msg, index) => (
          <div key={index} className={`mb-3 p-3 rounded-lg ${
            msg.author === 'ai' ? 'bg-gray-800 text-gray-200' : 'bg-green-900/50 text-green-300 italic'
          }`}>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentaryFeed;
