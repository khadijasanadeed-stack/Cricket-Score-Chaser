import React from 'react';

const SvgFallbackLogo: React.FC<{
    bgColor: string;
    textColor: string;
    text: string;
    ariaLabel: string;
    svgProps?: React.SVGProps<SVGSVGElement>;
}> = ({ bgColor, textColor, text, ariaLabel, svgProps }) => (
    <svg viewBox="0 0 100 100" aria-label={ariaLabel} {...svgProps}>
        <circle cx="50" cy="50" r="50" fill={bgColor} />
        <text
            x="50"
            y="50"
            dy=".3em"
            textAnchor="middle"
            fill={textColor}
            fontSize="40"
            fontFamily="Impact, sans-serif"
            fontWeight="bold"
        >
            {text}
        </text>
    </svg>
);

export const TeamLogo: React.FC<{ logo: string; teamName: string; className?: string }> = ({ logo, teamName, className }) => {
    const isUrl = logo.startsWith('https://');

    if (isUrl) {
        return (
            <div className={`w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center p-1 ${className || ''}`}>
                <img
                    src={logo}
                    alt={`${teamName} logo`}
                    className="w-full h-full object-contain"
                />
            </div>
        );
    }
    
    // Fallback for custom teams (non-URL logos)
    const pseudoRandomColor = (str: string) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const c = (hash & 0x00FFFFFF)
            .toString(16)
            .toUpperCase();
        return "#" + "00000".substring(0, 6 - c.length) + c;
    };

    return (
        <SvgFallbackLogo 
            svgProps={{ className }}
            bgColor={pseudoRandomColor(teamName)} 
            textColor="#FFFFFF" 
            text={logo} 
            ariaLabel={`${teamName} logo`}
        />
    );
};