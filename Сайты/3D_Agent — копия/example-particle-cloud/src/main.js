import * as THREE from 'three';
import gsap from 'gsap';

const CONFIG = {
  particleCount: 5000,
  particleSize: 2.5,
  attractionRadius: 15,
  attractionForce: 0.08,
  returnSpeed: 0.02,
  colors: {
    primary: 0x6366f1,
    secondary: 0x8b5cf6,
    accent: 0x06b6d4
  }
};

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 50;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x0a0a0f, 1);
container.appendChild(renderer.domElement);

const mouse = new THREE.Vector2(9999, 9999);
const target = new THREE.Vector3();
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const raycaster = new THREE.Raycaster();

const vertexShader = `
attribute float size;
attribute vec3 customColor;
varying vec3 vColor;
varying float vAlpha;
uniform float uTime;
uniform float uPixelRatio;

void main() {
  vColor = customColor;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float distanceFactor = 300.0 / -mvPosition.z;
  gl_PointSize = size * uPixelRatio * distanceFactor;
  vAlpha = clamp(1.0 - (-mvPosition.z - 20.0) / 80.0, 0.3, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}`;

const fragmentShader = `
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  if (dist > 0.5) discard;
  float alpha = 1.0 - smoothstep(0.2, 0.5, dist);
  alpha *= vAlpha;
  gl_FragColor = vec4(vColor, alpha);
}`;

function createParticles() {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(CONFIG.particleCount * 3);
  const originalPositions = new Float32Array(CONFIG.particleCount * 3);
  const sizes = new Float32Array(CONFIG.particleCount);
  const colors = new Float32Array(CONFIG.particleCount * 3);

  const colorPalette = [
    new THREE.Color(CONFIG.colors.primary),
    new THREE.Color(CONFIG.colors.secondary),
    new THREE.Color(CONFIG.colors.accent)
  ];

  for (let i = 0; i < CONFIG.particleCount; i++) {
    const i3 = i * 3;
    const radius = 40 * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    originalPositions[i3] = positions[i3];
    originalPositions[i3 + 1] = positions[i3 + 1];
    originalPositions[i3 + 2] = positions[i3 + 2];

    sizes[i] = CONFIG.particleSize * (0.5 + Math.random());
    const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('originalPosition', new THREE.BufferAttribute(originalPositions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('customColor', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) } },
    vertexShader, fragmentShader,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(geometry, material);
  particles.userData.originalPositions = originalPositions;
  return particles;
}

const particles = createParticles();
scene.add(particles);

function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  raycaster.ray.intersectPlane(plane, target);
}

window.addEventListener('mousemove', onMouseMove);

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  particles.material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
}

window.addEventListener('resize', onResize);

function animate() {
  requestAnimationFrame(animate);
  const time = performance.now() * 0.001;
  particles.material.uniforms.uTime.value = time;

  const positions = particles.geometry.attributes.position.array;
  const originalPositions = particles.userData.originalPositions;

  for (let i = 0; i < CONFIG.particleCount; i++) {
    const i3 = i * 3;
    const dx = target.x - positions[i3];
    const dy = target.y - positions[i3 + 1];
    const dz = target.z - positions[i3 + 2];
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (distance < CONFIG.attractionRadius) {
      const force = (1 - distance / CONFIG.attractionRadius) * CONFIG.attractionForce;
      positions[i3] += (dx / distance) * force;
      positions[i3 + 1] += (dy / distance) * force;
      positions[i3 + 2] += (dz / distance) * force;
    }

    positions[i3] += (originalPositions[i3] - positions[i3]) * CONFIG.returnSpeed;
    positions[i3 + 1] += (originalPositions[i3 + 1] - positions[i3 + 1]) * CONFIG.returnSpeed;
    positions[i3 + 2] += (originalPositions[i3 + 2] - positions[i3 + 2]) * CONFIG.returnSpeed;
  }

  particles.geometry.attributes.position.needsUpdate = true;
  particles.rotation.y = time * 0.05;
  renderer.render(scene, camera);
}

function initAnimation() {
  const sizes = particles.geometry.attributes.size.array;
  const startSizes = new Float32Array(sizes.length).fill(0);
  particles.geometry.attributes.size.array.set(startSizes);
  particles.geometry.attributes.size.needsUpdate = true;

  const sizeObj = { value: 0 };
  gsap.to(sizeObj, {
    value: 1,
    duration: 2,
    ease: 'elastic.out(1, 0.5)',
    onUpdate: () => {
      const scale = sizeObj.value;
      const currentSizes = particles.geometry.attributes.size.array;
      for (let i = 0; i < CONFIG.particleCount; i++) {
        currentSizes[i] = CONFIG.particleSize * (0.5 + Math.random()) * scale;
      }
      particles.geometry.attributes.size.needsUpdate = true;
    },
    onComplete: () => { document.getElementById('loading').style.display = 'none'; }
  });

  particles.scale.set(0, 0, 0);
  gsap.to(particles.scale, { x: 1, y: 1, z: 1, duration: 1.5, ease: 'expo.out' });
}

initAnimation();
animate();