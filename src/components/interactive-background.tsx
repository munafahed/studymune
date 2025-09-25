'use client';

import { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { type Container, type ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from 'tsparticles-slim';
import { useTheme } from 'next-themes';

export default function InteractiveBackground() {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {};

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: theme === 'dark' ? 'hsl(260 20% 5%)' : 'hsl(105 10% 96%)',
        },
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },
        },
        modes: {
          grab: {
            distance: 200,
            links: {
                opacity: 0.5,
            }
          },
        },
      },
      particles: {
        color: {
          value: theme === 'dark' ? '#c084fc' : 'hsl(138 30% 30%)',
        },
        links: {
          color: theme === 'dark' ? '#a855f7' : 'hsl(138 30% 40%)',
          distance: 150,
          enable: true,
          opacity: 0.2,
          width: 1,
        },
        collisions: {
          enable: false,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: {
            default: 'bounce',
          },
          random: true,
          speed: 1,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 40,
        },
        opacity: {
          value: { min: 0.1, max: 0.5 },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1, max: 8 },
        },
      },
      detectRetina: true,
    }),
    [theme],
  );

  if (init) {
    return (
        <Particles
          id="tsparticles"
          key={theme}
          particlesLoaded={particlesLoaded}
          options={options}
          className="absolute inset-0 -z-0"
        />
    );
  }

  return null;
};
