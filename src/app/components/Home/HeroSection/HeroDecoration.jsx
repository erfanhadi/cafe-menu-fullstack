import React from 'react'

function HeroDecoration() {
    return (
        <svg
            width="1357"
            height="1024"
            preserveAspectRatio="none"
            viewBox="0 0 1357 1024"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute top-0 left-0 h-full w-full z-40"
        >
            <defs>
                {/* Top Gradient: Dark to Light */}
                <linearGradient
                    id="topGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#18110a" />
                    <stop offset="100%" stopColor="#bc9e83" />
                </linearGradient>

                {/* Bottom Gradient: Light to Dark */}
                <linearGradient
                    id="bottomGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#bc9e83" />
                    <stop offset="100%" stopColor="#18110a" />
                </linearGradient>
            </defs>

            {/* Top Shape */}
            <path
                d="M434.5 193.5C1006.1 401.9 1347 151.333 1353.5 0H-3V238C76.5 197.833 275.3 132.7 434.5 193.5Z"
                fill="url(#topGradient)"
            />

            {/* Bottom Shape */}
            <path
                d="M434.5 1025.5C367 826.5 33.5 759.5 -3 773.5V1025.5H434.5Z"
                fill="url(#bottomGradient)"
            />

            <mask
                id="stroke0_1_3"
                maskUnits="userSpaceOnUse"
                x="-6"
                y="-3"
                width="1363"
                height="1032"
                fill="black"
            >
                <rect
                    fill="white"
                    x="-6"
                    y="-3"
                    width="1363"
                    height="1032"
                />

                <path d="M434.5 193.5C1006.1 401.9 1347 151.333 1353.5 0H-3V238C76.5 197.833 275.3 132.7 434.5 193.5Z" />

                <path d="M434.5 1025.5C367 826.5 33.5 759.5 -3 773.5V1025.5H434.5Z" />
            </mask>

            {/* Shape Borders */}
            <path
                d="M1353.5 0C1347 151.333 1006.1 401.9 434.5 193.5C275.3 132.7 76.5 197.833 -3 238V0H1353.5ZM-3 773.5C33.5 759.5 367 826.5 434.5 1025.5H-3V773.5Z"
                strokeWidth="6"
                stroke="#5E4E41"
                mask="url(#stroke0_1_3)"
            />
        </svg>
    )
}

export default HeroDecoration