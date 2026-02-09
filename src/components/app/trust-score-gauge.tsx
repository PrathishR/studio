'use client';

import { useState, useEffect } from 'react';

type TrustScoreGaugeProps = {
  value: number;
};

export function TrustScoreGauge({ value }: TrustScoreGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setAnimatedValue(value));
    return () => cancelAnimationFrame(animation);
  }, [value]);

  const circumference = 2 * Math.PI * 52; // 2 * pi * r
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;

  const scoreColor =
    value < 40 ? 'hsl(var(--destructive))' : value < 70 ? '#f59e0b' : '#22c55e';

  return (
    <div className="relative h-48 w-48 mx-auto">
      <svg className="h-full w-full" viewBox="0 0 120 120">
        <circle
          className="text-muted/50"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
        />
        <circle
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          r="52"
          cx="60"
          cy="60"
          fill="transparent"
          stroke={scoreColor}
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold" style={{ color: scoreColor }}>
          {value}
        </span>
        <span className="text-sm text-muted-foreground">Trust Score</span>
      </div>
    </div>
  );
}
