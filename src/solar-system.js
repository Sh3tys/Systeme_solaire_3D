import {
  BackSide,
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  TextureLoader,
} from "three";
import { Planet } from "./planet";

export class SolarSystem extends Group {
  constructor() {
    super();

    const planetsConfig = {
      sun: {
        planetRadius: 50,
        planetTexture: "./assets/sun.jpeg",
        light: true,
      },
      mercury: {
        planetRadius: 8,
        planetDistance: 90,
        planetTilt: 0.03,
        planetRotation: 0.01,
        planetRevolution: 0.004,
        planetTexture: "./assets/mercury.jpg",
      },
      venus: {
        planetRadius: 10,
        planetDistance: 150,
        planetTilt: 177.36,
        planetRotation: 0.008,
        planetRevolution: 0.003,
        planetTexture: "./assets/venus.jpeg",
      },
      earth: {
        planetRadius: 12,
        planetDistance: 220,
        planetTilt: 23.44,
        planetRotation: 0.02,
        planetRevolution: 0.002,
        planetTexture: "./assets/earth.jpg",
      },
      mars: {
        planetRadius: 10,
        planetDistance: 290,
        planetTilt: 25.19,
        planetRotation: 0.018,
        planetRevolution: 0.0018,
        planetTexture: "./assets/mars.jpeg",
      },
      jupiter: {
        planetRadius: 28,
        planetDistance: 380,
        planetTilt: 3.12,
        planetRotation: 0.015,
        planetRevolution: 0.001,
        planetTexture: "./assets/jupiter.jpeg",
      },
      saturn: {
        planetRadius: 24,
        planetDistance: 500,
        planetTilt: 26.73,
        planetRotation: 0.013,
        planetRevolution: 0.0009,
        planetTexture: "./assets/saturn.jpg",
        planetRings: {
          innerRadiusFactor: 1.25,
          outerRadiusFactor: 2,
          color: 0xffffff,
        },
      },
      uranus: {
        planetRadius: 18,
        planetDistance: 620,
        planetTilt: 97.8,
        planetRotation: 0.012,
        planetRevolution: 0.0007,
        planetTexture: "./assets/uranus.jpg",
      },
      neptune: {
        planetRadius: 17,
        planetDistance: 750,
        planetTilt: 29.58,
        planetRotation: 0.011,
        planetRevolution: 0.0006,
        planetTexture: "./assets/neptune.jpg",
      },
    };

    const textureLoader = new TextureLoader();

    const createPlanet = (config) =>
      new Planet({
        ...config,
        planetTexture: textureLoader.load(config.planetTexture),
      });

    this.planets = Object.fromEntries(
      Object.entries(planetsConfig).map(([key, config]) => {
        const planet = createPlanet(config);
        this.add(planet);
        return [key, planet];
      }),
    );

    const satellitesConfig = {
      moon: {
        config: {
          planetRadius: 4,
          planetDistance: 30,
          planetTilt: 1.54,
          planetRotation: 0.01,
          planetRevolution: 0.01,
          planetTexture: "./assets/moon.jpeg",
        },
        parent: this.planets.earth,
      },
      phobos: {
        config: {
          planetRadius: 2,
          planetDistance: 22,
          planetRotation: 0.02,
          planetRevolution: 0.02,
          planetTexture: "./assets/phobos.jpeg",
        },
        parent: this.planets.mars,
      },
      deimos: {
        config: {
          planetRadius: 4,
          planetDistance: 40,
          planetRotation: 0.01,
          planetRevolution: 0.01,
          planetTexture: "./assets/deimos.jpeg",
        },
        parent: this.planets.mars,
      },
      io: {
        config: {
          planetRadius: 3,
          planetDistance: 45,
          planetRotation: 0.02,
          planetRevolution: 0.02,
          planetTexture: "./assets/io.jpeg",
        },
        parent: this.planets.jupiter,
      },
      europa: {
        config: {
          planetRadius: 2.8,
          planetDistance: 70,
          planetRotation: 0.018,
          planetRevolution: 0.018,
          planetTexture: "./assets/europa.jpeg",
        },
        parent: this.planets.jupiter,
      },
      ganymede: {
        config: {
          planetRadius: 4.2,
          planetDistance: 100,
          planetRotation: 0.016,
          planetRevolution: 0.016,
          planetTexture: "./assets/ganymede.jpeg",
        },
        parent: this.planets.jupiter,
      },
      callisto: {
        config: {
          planetRadius: 3.8,
          planetDistance: 140,
          planetRotation: 0.014,
          planetRevolution: 0.014,
          planetTexture: "./assets/callisto.jpeg",
        },
        parent: this.planets.jupiter,
      },
      titan: {
        config: {
          planetRadius: 3.5,
          planetDistance: 90,
          planetRotation: 0.012,
          planetRevolution: 0.012,
          planetTexture: "./assets/titan.jpeg",
        },
        parent: this.planets.saturn,
      },
    };

    this.satellites = Object.fromEntries(
      Object.entries(satellitesConfig).map(([key, config]) => {
        const planet = createPlanet(config.config);
        config.parent.addSatellite(planet);
        return [key, planet];
      }),
    );

    const stars = new Mesh(
      new BoxGeometry(1500, 1500, 1500),
      new MeshBasicMaterial({
        map: textureLoader.load("./assets/stars.jpeg"),
        side: BackSide,
      }),
    );
    stars.material.map.colorSpace = SRGBColorSpace;
    this.add(stars);
  }

  refresh(dt) {
    [...Object.values(this.planets), ...Object.values(this.satellites)].forEach(
      (body) => {
        body.refresh(dt);
      },
    );
  }
}
