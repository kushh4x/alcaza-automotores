import React from 'react';

const Logo = ({ className = "", size = "default" }) => {
  const sizes = {
    small: "w-8 h-8",
    default: "w-10 h-10", 
    large: "w-12 h-12",
    xl: "w-16 h-16"
  };

  return (
    <div className={`${sizes[size]} ${className} relative`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fondo circular con patrón de panal de abejas */}
        <defs>
          <pattern
            id="honeycomb"
            x="0"
            y="0"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(10)"
          >
            <polygon
              points="5,0 10,2.5 10,7.5 5,10 0,7.5 0,2.5"
              fill="#000000"
              opacity="0.3"
            />
          </pattern>
          <pattern
            id="honeycomb2"
            x="0"
            y="0"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(10) rotate(90)"
          >
            <polygon
              points="5,0 10,2.5 10,7.5 5,10 0,7.5 0,2.5"
              fill="#000000"
              opacity="0.2"
            />
          </pattern>
        </defs>

        {/* Círculo con patrón */}
        <circle cx="50" cy="50" r="50" fill="url(#honeycomb)" />
        <circle cx="50" cy="50" r="50" fill="url(#honeycomb2)" />
        
        {/* Círculo principal */}
        <circle cx="50" cy="50" r="45" fill="#ff6b35" opacity="0.9" />
        
        {/* Triángulos decorativos */}
        <polygon
          points="50,15 65,35 35,35"
          fill="#000000"
          opacity="0.8"
        />
        <polygon
          points="50,85 35,65 65,65"
          fill="#000000"
          opacity="0.8"
        />
        
        {/* Llave de coche */}
        <g transform="translate(50, 50)">
          {/* Parte superior de la llave */}
          <rect
            x="-2"
            y="-12"
            width="4"
            height="15"
            fill="#000000"
            rx="1"
          />
          {/* Cabeza de la llave */}
          <rect
            x="-3"
            y="-15"
            width="6"
            height="4"
            fill="#000000"
            rx="1"
          />
          {/* Dientes de la llave */}
          <rect
            x="-4"
            y="-15"
            width="1"
            height="3"
            fill="#000000"
          />
          <rect
            x="3"
            y="-15"
            width="1"
            height="3"
            fill="#000000"
          />
          <rect
            x="-1.5"
            y="-15"
            width="3"
            height="3"
            fill="#000000"
          />
          {/* Parte inferior de la llave */}
          <rect
            x="-1"
            y="3"
            width="2"
            height="8"
            fill="#000000"
            rx="1"
          />
          {/* Dientes inferiores */}
          <rect
            x="-3"
            y="10"
            width="1"
            height="2"
            fill="#000000"
          />
          <rect
            x="-1"
            y="10"
            width="2"
            height="2"
            fill="#000000"
          />
          <rect
            x="2"
            y="10"
            width="1"
            height="2"
            fill="#000000"
          />
          {/* Mangos curvados */}
          <path
            d="M -6 3 Q -8 8 -8 12"
            stroke="#000000"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 6 3 Q 8 8 8 12"
            stroke="#000000"
            strokeWidth="2"
            fill="none"
          />
        </g>
        
        {/* Texto "AA" estilizado */}
        <text
          x="50"
          y="55"
          fontFamily="Arial, sans-serif"
          fontSize="24"
          fontWeight="bold"
          fill="#000000"
          textAnchor="middle"
          className="select-none"
        >
          AA
        </text>
      </svg>
    </div>
  );
};

export default Logo;
