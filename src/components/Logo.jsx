import React from 'react';

const Logo = ({ variant = 'original', size = 50 }) => {
    const colors = {
        original: {
            bg: '#E6D2C1',
            text: '#4B2E21',
            gold: '#D4AF37'
        },
        luxury: {
            bg: '#0A0A0A',
            text: '#D4AF37',
            gold: '#F1D592'
        }
    };

    const current = variant === 'luxury' ? colors.luxury : colors.original;

    return (
        <div style={{
            width: size,
            height: size,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <svg
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: '100%' }}
            >
                {/* Background Circle if Original */}
                {variant === 'original' && (
                    <circle cx="100" cy="100" r="95" fill={current.bg} />
                )}

                {/* The 'C' - Redrawn with more elegant serif curves */}
                <path
                    d="M130 50 C110 35, 70 35, 50 70 C30 110, 50 160, 100 165 C120 165, 140 155, 150 140"
                    stroke={current.text}
                    strokeWidth="18"
                    strokeLinecap="round"
                    fill="none"
                />

                {/* The Minimalist Heart Detail */}
                <path
                    d="M115 110 C105 100, 90 105, 90 120 C90 140, 115 160, 115 160 C115 160, 140 140, 140 120 C140 105, 125 100, 115 110 Z"
                    fill="none"
                    stroke={current.text}
                    strokeWidth="8"
                />

                {/* Arched Text (Simplified representation for SVG) */}
                <defs>
                    <path id="textPath" d="M165,100 A65,65 0 1,1 150,150" />
                </defs>
                <text fill={current.text} style={{ fontSize: '14px', fontFamily: 'serif', letterSpacing: '2px', textTransform: 'uppercase' }}>
                    <textPath href="#textPath" startOffset="0%">
                        Clofe • Páscoa 2026
                    </textPath>
                </text>

                {/* Luxury Gold Rim */}
                <circle cx="100" cy="100" r="98" stroke={current.gold} strokeWidth="2" opacity="0.5" />
            </svg>
        </div>
    );
};

export default Logo;
