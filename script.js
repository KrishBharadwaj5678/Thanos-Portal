import * as THREE from "https://unpkg.com/three@0.110.0/build/three.module.js";

// Scene Variables
let scene,
  sceneLight,
  cam,
  renderer,
  portalGeo,
  portalMaterial,
  smokeGeo,
  smokeMaterial,
  clock,
  portalParticles = [],
  portalLight;

// Initialize Scene
let initScene = () => {
  // Creating Scene
  scene = new THREE.Scene();

  // Creating Scene Light
  sceneLight = new THREE.DirectionalLight(0xffffff, 0.5);
  sceneLight.position.set(0, 0, 1);
  scene.add(sceneLight);

  // Blue Portal Light
  portalLight = new THREE.PointLight(0x062d89, 30, 600, 1.7);
  portalLight.position.set(0, 0, 250);
  scene.add(portalLight);

  // Creating Camera
  cam = new THREE.PerspectiveCamera(
    80,
    window.innerWidth / window.innerHeight,
    1,
    10000,
  );
  cam.position.z = 1000;
  scene.add(cam);

  // Creating WebGL Renderer
  renderer = new THREE.WebGLRenderer();
  renderer.setClearColor(0x000000, 1);
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);
  particleSetup();
};

// Creating Particles
let particleSetup = () => {
  // Loading Texture for Particles
  let loader = new THREE.TextureLoader();
  loader.load("assets/smoke.png", (texture) => {
    // Portal Particle
    portalGeo = new THREE.PlaneGeometry(350, 350);
    portalMaterial = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
    });

    // Smoke Particle
    smokeGeo = new THREE.PlaneGeometry(1000, 1000);
    smokeMaterial = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
    });

    // Portal Particles created in a circular pattern
    for (let p = 880; p > 250; p--) {
      let particle = new THREE.Mesh(portalGeo, portalMaterial);
      particle.position.set(
        0.5 * p * Math.cos((4 * p * Math.PI) / 180),
        0.5 * p * Math.sin((4 * p * Math.PI) / 180),
        0.1 * p,
      );
      particle.rotation.z = Math.random() * 360;
      portalParticles.push(particle);
      scene.add(particle);
    }

    // Background Particles created in random positions
    for (let p = 0; p < 40; p++) {
      let particle = new THREE.Mesh(smokeGeo, smokeMaterial);
      particle.position.set(
        Math.random() * 1000 - 500,
        Math.random() * 400 - 200,
        25,
      );
      particle.rotation.z = Math.random() * 360;
      particle.material.opacity = 0.4;
      portalParticles.push(particle);
      scene.add(particle);
    }

    // Start Animation
    clock = new THREE.Clock();
    animate();
  });
};

// Animation Loop
let animate = () => {
  // Rotating Particles and changing light power randomly
  let delta = clock.getDelta();
  // Rotating portal particles faster than smoke particles to create a depth effect
  portalParticles.forEach((p) => {
    p.rotation.z -= delta * 1.5;
  });
  // Randomly changing light power to create a flickering effect
  if (Math.random() > 0.9) {
    portalLight.power = 350 + Math.random() * 500;
  }
  // Rendering Scene
  renderer.render(scene, cam);
  requestAnimationFrame(animate);
};

// Resize
window.addEventListener("resize", () => {
  let width = window.innerWidth;
  let height = window.innerHeight;
  renderer.setSize(width, height);
  cam.aspect(width, height);
  cam.updateProjectionMatrix();
});

// Initialize the scene
initScene();
