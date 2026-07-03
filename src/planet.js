import {
  Group,
  SphereGeometry,
  Mesh,
  SRGBColorSpace,
  PointLight,
  MeshPhongMaterial,
  MeshStandardMaterial,
  PointLightHelper,
  BufferGeometry,
  Vector3,
  Line,
  LineDashedMaterial,
  CircleGeometry,
  RingGeometry,
  DoubleSide,
  TorusGeometry,
  MeshBasicMaterial,
  Object3D,
} from "three";
import { DEG2RAD } from "three/src/math/MathUtils.js";

export class Planet extends Group {
  constructor(params = {}) {
    super();

    this.planetRadius = params.planetRadius ?? 1;
    this.planetDistance = params.planetDistance ?? 0;
    this.planetRotation = params.planetRotation ?? 0;
    this.planetRevolution = params.planetRevolution ?? 0;
    this.planetTexture = params.planetTexture ?? null;
    this.planetTilt = params.planetTilt ?? 0;
    this.planetRings = params.planetRings ?? null;
    this.planetDebug = params.planetDebug ?? true;
    this.hasEmbeddedLight = params.light ?? false;

    this.setup();
  }

  refresh(dt) {
    this.rotation.y += dt * this.planetRevolution;
    this.bodyMesh.rotation.y += dt * this.planetRotation;
  }

  setup() {
    this.setupBody();

    if (this.planetDebug) {
      this.setupDebug();
    }

    if (this.planetRings !== null) {
      this.setupRings();
    }

    if (this.hasEmbeddedLight) {
      this.setupLight();
    }
  }

  setupBody() {
    this.bodyGeometry = new SphereGeometry(this.planetRadius, 64, 64);

    // Couleur de secours (utilisée uniquement si aucune texture n'est fournie
    // ou si son chargement échoue). On ne force plus le noir, ce qui évite
    // les sphères invisibles quand une texture ne se charge pas.
    this.bodyMaterial = new MeshStandardMaterial({ color: 0xffffff });

    if (this.planetTexture !== null) {
      this.planetTexture.colorSpace = SRGBColorSpace;
      this.bodyMaterial.map = this.planetTexture;

      // Si le chargement de la texture échoue (mauvais chemin, 404, etc.),
      // on retombe sur une couleur visible plutôt que de rester noir.
      this.planetTexture.onLoad = () => {
        this.bodyMaterial.needsUpdate = true;
      };
    }

    this.body = new Object3D();
    this.body.rotation.z = -this.planetTilt * DEG2RAD;
    this.body.position.x = this.planetDistance;
    this.add(this.body);

    this.bodyMesh = new Mesh(this.bodyGeometry, this.bodyMaterial);
    this.bodyMesh.receiveShadow = true;
    this.bodyMesh.castShadow = true;
    this.body.add(this.bodyMesh);
  }

  setupDebug() {
    // Tilt axis
    this.body.add(
      new Line(
        new BufferGeometry().setFromPoints([
          new Vector3(0, -this.planetRadius * 1.5, 0),
          new Vector3(0, this.planetRadius * 1.5, 0),
        ]),
        new LineDashedMaterial({
          color: 0xffff00,
        }),
      ),
    );

    // Orbit trajectory
    if (this.planetDistance > 0) {
      this.add(
        new Mesh(
          new TorusGeometry(this.planetDistance, 0.2, 16, 100).rotateX(
            -Math.PI * 0.5,
          ),
          new MeshBasicMaterial({ color: 0xaaaaaa }),
        ),
      );
    }
  }

  setupRings() {
    const { innerRadiusFactor, outerRadiusFactor, color } = this.planetRings;

    const ring = new Mesh(
      new RingGeometry(
        innerRadiusFactor * this.planetRadius,
        outerRadiusFactor * this.planetRadius,
        64,
      ).rotateX(Math.PI * 0.5),
      new MeshStandardMaterial({
        side: DoubleSide,
        transparent: true,
        opacity: 0.8,
        color,
      }),
    );

    this.body.add(ring);
  }

  setupLight() {
    this.light = new PointLight(0xffffff, 200000);
    this.light.castShadow = true;
    this.lightHelper = new PointLightHelper(this.light);
    this.add(this.light, this.lightHelper);
  }

  addSatellite(planet) {
    this.body.add(planet);
  }
}
