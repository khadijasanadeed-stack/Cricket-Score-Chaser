import React from 'react';

const SvgLogo: React.FC<{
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


const TeamLogos: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
    'IND': (props) => <SvgLogo {...props} bgColor="#0084FF" textColor="#FF9933" text="IND" ariaLabel="India team logo" />,
    'AUS': (props) => <SvgLogo {...props} bgColor="#006847" textColor="#FFCD00" text="AUS" ariaLabel="Australia team logo" />,
    'CSK': (props) => <SvgLogo {...props} bgColor="#FDB913" textColor="#0081E5" text="CSK" ariaLabel="Chennai Super Kings team logo" />,
    'MI': (props) => <SvgLogo {...props} bgColor="#004B8D" textColor="#DAA520" text="MI" ariaLabel="Mumbai Indians team logo" />,
};

export const TeamLogo: React.FC<{ logoKey: string; className?: string }> = ({ logoKey, className }) => {
    const LogoComponent = TeamLogos[logoKey];
    if (LogoComponent) {
        return <LogoComponent className={className} />;
    }
    // Fallback to emoji if no SVG logo is found
    return <span className={`text-3xl leading-none flex items-center justify-center ${className || ''}`}>{logoKey}</span>;
};
