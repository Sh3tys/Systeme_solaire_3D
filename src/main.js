import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Clock,
  AmbientLight,
  Vector3,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SolarSystem } from "./solar-system";
const scene = new Scene();

const canvas = document.querySelector("#webgl");

const ambient = new AmbientLight(0xffffff, 0.5);
scene.add(ambient);

const solarSystem = new SolarSystem();
scene.add(solarSystem);

const viewportSize = {
  width: window.innerWidth,
  height: window.innerHeight,
};

const camera = new PerspectiveCamera(
  75,
  viewportSize.width / viewportSize.height,
);
camera.position.set(25, 185, 145);

const renderer = new WebGLRenderer({ canvas });
renderer.setSize(viewportSize.width, viewportSize.height);

const controls = new OrbitControls(camera, canvas);
controls.target = new Vector3(100, 0, 0);

window.addEventListener("resize", () => {
  viewportSize.width = window.innerWidth;
  viewportSize.height = window.innerHeight;

  camera.aspect = viewportSize.width / viewportSize.height;
  camera.updateProjectionMatrix();

  renderer.setSize(viewportSize.width, viewportSize.height);
});

const clock = new Clock();

const tick = () => {
  const delta = clock.getDelta();

  solarSystem.refresh(delta * 100);

  controls.update();

  renderer.render(scene, camera);

  requestAnimationFrame(tick);
};

tick();
