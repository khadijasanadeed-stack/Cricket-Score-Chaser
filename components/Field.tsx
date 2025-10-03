import React from 'react';

const Field: React.FC = () => (
  <svg viewBox="0 0 800 550" className="w-full h-full" aria-label="Cricket field diagram">
    {/* Outer field */}
    <ellipse cx="400" cy="275" rx="380" ry="250" fill="#228B22" stroke="#FFFFFF" strokeWidth="2" />
    
    {/* 30-yard circle */}
    <ellipse cx="400" cy="275" rx="200" ry="140" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="5,5" fill="none" />

    {/* Pitch */}
    <rect x="300" y="265" width="200" height="20" rx="5" fill="#A0522D" />
    
    {/* Stumps */}
    <rect x="310" y="272" width="2" height="6" fill="#FFFFFF" />
    <rect x="488" y="272" width="2" height="6" fill="#FFFFFF" />

    {/* Creases */}
    <line x1="315" y1="260" x2="315" y2="290" stroke="#FFFFFF" strokeWidth="1" />
    <line x1="485" y1="260" x2="485" y2="290" stroke="#FFFFFF" strokeWidth="1" />
  </svg>
);

export default Field;