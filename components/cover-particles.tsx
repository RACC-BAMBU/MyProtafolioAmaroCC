
"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 

const CoverParticles = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine); 
    }).then(() => {
      setInit(true);
    });
  }, []);

  return (
    init && (
      <Particles
        id="tsparticles"
        options={{
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "grab", 
              },
            },
            modes: {
              push: {
                quantity: 6,
              },
              grab: {
                distance: 200,
                links: {
                  opacity: 0.7,
                },
              },
            },
          },
          particles: {
            color: {
              value: "#FFD700", 
            },
            links: {
              color: "#FFD700",
              distance: 140,
              enable: true,
              opacity: 0.6,
              width: 1,
            },
            move: {
              enable: true,
              speed: 2,
              outModes: {
                default: "out", 
              },
            },
            number: {
              value: 60,
              density: {
                enable: true,
                width: 800,   
              },
              
            },
            opacity: {
              value: 0.6,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 4 },
            },
          },
          detectRetina: true,
        }}
      />
    )
  );
};


export default CoverParticles;
