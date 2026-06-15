import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import "../App.css";


const Particle = () => {
const particlesInit = useCallback(async (engine) => {
  await loadFull(engine);
}, []);

const particlesLoaded = useCallback(async () => {}, []);
  return (
    <>
<div
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: -1,
  }}
>
    <Particles
      id="firefly-particles"
      init={particlesInit}
      loaded={particlesLoaded}
     options={{
fullScreen: {
  enable: false,
},

  background: {
    color: {
      value: "#050816",
    },
  },

  fpsLimit: 120,

  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        area: 800,
      },
    },

color: {
  value: "#f5c542",
},

    shape: {
      type: "circle",
    },

    opacity: {
      value: 0.5,
    },

    size: {
      value: { min: 2, max: 5 },
    },

    links: {
      enable: true,
      distance: 150,
color: "#f5c542",
      opacity: 0.3,
      width: 1,
    },

    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      random: false,
      straight: false,
      outModes: {
        default: "bounce",
      },
    },
  },

  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },

      resize: true,
    },

    modes: {
      grab: {
        distance: 180,
        links: {
          opacity: 1,
        },
      },
    },
  },

  detectRetina: true,
}}
    />
    </div>
    </>
  );
};

export default Particle;
