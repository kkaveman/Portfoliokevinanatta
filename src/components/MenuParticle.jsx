import React, { useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const MenuParticle = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const options = {
    fullScreen: { enable: false },
    style: {
      position: "absolute"
    },
    particles: {
      number: {
        value: 10,
        density: {
          enable: true,
          value_area: 800
        }
      },
      color: {
        value: "#ffffff"
      },
      shape: {
        type: "circle",
      },
      opacity: {
        value: 0.6,
        random: false,
        animation: {
          enable: true,
          speed: 0.8,
          minimumValue: 0,
          sync: false
        }
      },
      size: {
        value: 2,
        random: true
      },
      move: {
        enable: true,
        speed: 3,
        direction: "top",
        straight: true,
        outModes: {
          default: "destroy",
          bottom: "none"
        }
      }
    },
    emitters: {
      direction: "top",
      life: {
        count: 0,
        duration: 0.1,
        delay: 0.1
      },
      rate: {
        delay: 0.1,
        quantity: 3
      },
      size: {
        width: 100,
        height: 10
      },
      position: {
        y: 100,
        x: 50
      }
    }
  };

  return (
    <Particles
      id={`tsparticles-${Math.random()}`}
      init={particlesInit}
      options={options}
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 1
      }}
    />
  );
};

export default MenuParticle;
