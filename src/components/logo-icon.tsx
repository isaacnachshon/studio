import * as React from "react"

export const LogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    width="100"
    height="100"
    {...props}
  >
    {/* Diamond */}
    <path
      d="M50 10 L80 40 L50 90 L20 40 Z"
      fill="hsl(var(--primary))"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="2"
    />
    <path d="M20 40 L80 40" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" />
    <path d="M50 10 L35 40 L50 90 L65 40 Z" stroke="hsl(var(--primary-foreground))" strokeWidth="1" fill="none" />

    {/* Sparkles */}
    <path d="M45 5 L50 0 L55 5" fill="none" stroke="hsl(var(--accent))" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 35 L15 40 L10 45" fill="none" stroke="hsl(var(--accent))" strokeWidth="2" strokeLinecap="round" />
    <path d="M90 35 L85 40 L90 45" fill="none" stroke="hsl(var(--accent))" strokeWidth="2" strokeLinecap="round" />

    {/* Phone Receiver integrated */}
    <g transform="translate(25, 30) scale(0.5) rotate(-30)">
        <path 
            d="M37.36,6.26a12.53,12.53,0,0,0-8.84,3.69L25.3,13.17a2.5,2.5,0,0,0,0,3.54l3.53,3.53a2.5,2.5,0,0,0,3.54,0l3.22-3.22a6.53,6.53,0,0,1,9.23,0,6.53,6.53,0,0,1,0,9.23L32,39.09a15.54,15.54,0,0,1-22,0L6.26,35.36a12.53,12.53,0,0,1,0-17.72l3.69-3.69a12.53,12.53,0,0,0,17.72,0l3.22-3.22a2.5,2.5,0,0,0,0-3.54L27.35,3.54a2.5,2.5,0,0,0-3.54,0L20.59,6.76a6.53,6.53,0,0,1-9.23,0,6.53,6.53,0,0,1,0-9.23L23.74-5.2a15.54,15.54,0,0,1,22,0Z" 
            fill="hsl(var(--primary-foreground))"
            transform="translate(0, 0)"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
        />
    </g>
  </svg>
);
