'use client';

import React, { useEffect, useState } from 'react';

const RainEffect = () => {
  const [rain, setRain] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const drops: React.ReactNode[] = [];
    const numDrops = 150;

    for (let i = 0; i < numDrops; i++) {
      const left = Math.random() * 100;
      const animationDelay = Math.random() * 2.5;
      const animationDuration = 0.7 + Math.random() * 0.5;

      drops.push(
        <div
          key={i}
          className="rain-drop"
          style={{
            left: `${left}%`,
            animationDelay: `${animationDelay}s`,
            animationDuration: `${animationDuration}s`,
          }}
        />
      );
    }
    setRain(drops);
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {rain}
    </div>
  );
};

export default RainEffect;
