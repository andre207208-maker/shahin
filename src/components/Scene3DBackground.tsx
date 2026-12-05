import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createGoldenDustTexture,
  createLightRayTexture,
  probeWebGL,
} from '../three/proceduralTextures';

interface Scene3DBackgroundProps {
  onFallbackRequired?: () => void;
}

// Pre-allocated math helpers for zero GC inside render loop
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

interface ParticleDatum {
  x: number;
  y: number;
  z: number;
  baseScale: number;
  speedY: number;
  phase: number;
  rotSpeedX: number;
  rotSpeedY: number;
  swayAmp: number;
}

function createAstrolabeSculpture(
  goldMat: THREE.MeshStandardMaterial,
  brushedGoldMat: THREE.MeshStandardMaterial,
  obsidianMat: THREE.MeshStandardMaterial,
  glowGoldMat: THREE.MeshStandardMaterial,
  scale = 1
) {
  const group = new THREE.Group();
  group.scale.setScalar(scale);

  // 1. Primary outer chamfered gold ring
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.045, 20, 72),
    goldMat
  );
  group.add(outerRing);

  // 2. Counter-tilted secondary metallic ring
  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.04, 0.032, 18, 64),
    brushedGoldMat
  );
  midRing.rotation.set(Math.PI / 3, Math.PI / 6, 0);
  group.add(midRing);

  // 3. Inner precision equator ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.022, 16, 56),
    goldMat
  );
  innerRing.rotation.set(-Math.PI / 4, Math.PI / 3, 0);
  group.add(innerRing);

  // 4. Faceted obsidian core jewel
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    obsidianMat
  );
  group.add(core);

  // 5. Inner glowing gold frame around core
  const coreCage = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 0),
    new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
  );
  group.add(coreCage);

  // 6. Three orbital satellite beads
  const beadGeo = new THREE.SphereGeometry(0.055, 16, 16);
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const bead = new THREE.Mesh(beadGeo, glowGoldMat);
    bead.position.set(Math.cos(angle) * 1.35, Math.sin(angle) * 1.35, 0);
    group.add(bead);
  }

  return { group, outerRing, midRing, innerRing, core, coreCage };
}

export default function Scene3DBackground({
  onFallbackRequired,
}: Scene3DBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef(onFallbackRequired);
  fallbackRef.current = onFallbackRequired;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const probe = probeWebGL();
    if (!probe.supported) {
      fallbackRef.current?.();
      return;
    }

    const isSoftwareGl = probe.isSoftwareGl;
    const isMobileViewport = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: isMobileViewport ? 'default' : 'high-performance',
      });
    } catch {
      fallbackRef.current?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, isMobileViewport ? 1.5 : 2)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050507);
    scene.fog = new THREE.FogExp2(0x050507, 0.036);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      80
    );
    camera.position.set(0, 0, 11.5);

    // Studio IBL reflections for realistic metallic gold & obsidian crystal
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Dynamic ambient & 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x7d92bf, 0x1a1308, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6a8, 1.9);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.35);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const pointerLight = new THREE.PointLight(0xffd97d, 5.2, 22, 1.7);
    pointerLight.position.set(0, 1.2, 6.5);
    scene.add(pointerLight);

    // Shared PBR materials
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6be53,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15,
    });

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc99c2c,
      metalness: 0.9,
      roughness: 0.34,
      anisotropy: 0.75,
    });

    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x111116,
      metalness: 0.68,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const glowGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf7e199,
      emissive: 0xd4af37,
      emissiveIntensity: 0.85,
      metalness: 0.6,
      roughness: 0.2,
    });

    // Parallax world container
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Composite 3D golden geometric sculptures
    const leftAstrolabe = createAstrolabeSculpture(
      goldMat,
      brushedGoldMat,
      obsidianMat,
      glowGoldMat,
      isMobileViewport ? 0.78 : 1.05
    );
    leftAstrolabe.group.position.set(
      isMobileViewport ? -2.4 : -4.8,
      isMobileViewport ? 2.5 : 1.5,
      -3.4
    );
    worldGroup.add(leftAstrolabe.group);

    const rightAstrolabe = createAstrolabeSculpture(
      brushedGoldMat,
      goldMat,
      obsidianMat,
      glowGoldMat,
      isMobileViewport ? 0.72 : 0.96
    );
    rightAstrolabe.group.position.set(
      isMobileViewport ? 2.5 : 4.9,
      isMobileViewport ? -2.6 : -1.45,
      -4.1
    );
    worldGroup.add(rightAstrolabe.group);

    // Distant floating crown ring
    const crownRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.028, 16, 96),
      goldMat
    );
    crownRing.position.set(0, 0.3, -6.8);
    crownRing.rotation.set(Math.PI / 2.4, 0.2, 0);
    worldGroup.add(crownRing);

    // Floating metallic halo ring behind upper silhouette
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.018, 14, 80),
      brushedGoldMat
    );
    haloRing.position.set(0.3, 2.7, -5.6);
    haloRing.rotation.set(Math.PI / 3, -0.35, 0);
    worldGroup.add(haloRing);

    // Instanced golden geometric particles (faceted octahedrons)
    const instanceCount = isMobileViewport ? 110 : 250;
    const particleGeo = new THREE.OctahedronGeometry(0.055, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x8a6914,
      emissiveIntensity: 0.35,
    });
    const instancedParticles = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      instanceCount
    );
    instancedParticles.frustumCulled = false;

    const particleData: ParticleDatum[] = [];
    const palette = [0xf8e5a7, 0xd4af37, 0xe5be52, 0xb88918];

    for (let i = 0; i < instanceCount; i++) {
      const spreadX = isMobileViewport ? 11 : 19;
      const spreadY = 14;
      const datum: ParticleDatum = {
        x: (Math.random() - 0.5) * spreadX,
        y: (Math.random() - 0.5) * spreadY,
        z: -1.5 - Math.random() * 11,
        baseScale: 0.45 + Math.random() * 1.15,
        speedY: 0.12 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 0.9,
        rotSpeedY: (Math.random() - 0.5) * 1.1,
        swayAmp: 0.15 + Math.random() * 0.35,
      };
      particleData.push(datum);

      _dummy.position.set(datum.x, datum.y, datum.z);
      _dummy.scale.setScalar(datum.baseScale);
      _dummy.updateMatrix();
      instancedParticles.setMatrixAt(i, _dummy.matrix);

      _color.setHex(palette[i % palette.length]);
      instancedParticles.setColorAt(i, _color);
    }
    instancedParticles.instanceMatrix.needsUpdate = true;
    if (instancedParticles.instanceColor) {
      instancedParticles.instanceColor.needsUpdate = true;
    }
    instancedParticles.computeBoundingSphere();
    worldGroup.add(instancedParticles);

    // Glowing golden dust bokeh layer
    const dustCount = isMobileViewport ? 180 : 460;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustPhases = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * (isMobileViewport ? 14 : 24);
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      dustPositions[i * 3 + 2] = -0.5 - Math.random() * 13;
      dustPhases[i] = Math.random() * Math.PI * 2;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustTexture = createGoldenDustTexture();
    const dustMat = new THREE.PointsMaterial({
      size: isMobileViewport ? 0.2 : 0.24,
      map: dustTexture,
      color: 0xf4d47c,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    worldGroup.add(dustPoints);

    // Subtle cinematic light rays
    const rayTexture = createLightRayTexture();
    const rayPlanes: { mesh: THREE.Mesh; baseOpacity: number; phase: number }[] = [];
    const rayConfigs = [
      { x: -3.2, y: 2.2, z: -7.5, rotZ: -0.45, w: 4.5, h: 16, opacity: 0.13 },
      { x: 2.8, y: 2.8, z: -8.6, rotZ: 0.38, w: 5.2, h: 17, opacity: 0.1 },
      { x: 0.0, y: 3.4, z: -9.5, rotZ: -0.12, w: 6.5, h: 18, opacity: 0.08 },
    ];

    for (let i = 0; i < rayConfigs.length; i++) {
      const cfg = rayConfigs[i];
      const rayMat = new THREE.MeshBasicMaterial({
        map: rayTexture,
        transparent: true,
        opacity: cfg.opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const rayMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(cfg.w, cfg.h),
        rayMat
      );
      rayMesh.position.set(cfg.x, cfg.y, cfg.z);
      rayMesh.rotation.z = cfg.rotZ;
      worldGroup.add(rayMesh);
      rayPlanes.push({ mesh: rayMesh, baseOpacity: cfg.opacity, phase: i * 2.1 });
    }

    // Pointer & gyroscope parallax targets
    const targetInput = { x: 0, y: 0 };
    const smoothInput = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      targetInput.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetInput.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      const nx = (t.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((t.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      targetInput.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetInput.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const gx = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
      const gy = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
      targetInput.x = gx;
      targetInput.y = -gy;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, {
      passive: true,
    });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2)
      );
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Pre-compile shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let paused = document.hidden;
    let frameId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();

    const handleVisibilityChange = () => {
      paused = document.hidden;
      if (!paused) {
        clock.getDelta(); // reset delta jump after tab switch
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      fallbackRef.current?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        timerId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 5);
    }

    const updateScene = (delta: number, elapsed: number) => {
      // Smooth damped pointer parallax
      smoothInput.x = THREE.MathUtils.damp(
        smoothInput.x,
        targetInput.x,
        3.5,
        delta
      );
      smoothInput.y = THREE.MathUtils.damp(
        smoothInput.y,
        targetInput.y,
        3.5,
        delta
      );

      camera.position.x = smoothInput.x * 0.72;
      camera.position.y = smoothInput.y * 0.48;
      camera.lookAt(0, 0, -2.5);

      pointerLight.position.x = smoothInput.x * 5.2;
      pointerLight.position.y = smoothInput.y * 3.8 + 0.5;

      // Astrolabe composite sculptures animation
      leftAstrolabe.group.position.y =
        (isMobileViewport ? 2.5 : 1.5) + Math.sin(elapsed * 0.65) * 0.22;
      leftAstrolabe.outerRing.rotation.z = elapsed * 0.18;
      leftAstrolabe.outerRing.rotation.x = Math.sin(elapsed * 0.3) * 0.25;
      leftAstrolabe.midRing.rotation.y = elapsed * 0.28;
      leftAstrolabe.innerRing.rotation.x = -elapsed * 0.36;
      leftAstrolabe.core.rotation.y = elapsed * 0.45;
      leftAstrolabe.core.rotation.x = elapsed * 0.25;
      leftAstrolabe.coreCage.rotation.y = -elapsed * 0.3;

      rightAstrolabe.group.position.y =
        (isMobileViewport ? -2.6 : -1.45) +
        Math.cos(elapsed * 0.58 + 1.1) * 0.22;
      rightAstrolabe.outerRing.rotation.z = -elapsed * 0.16;
      rightAstrolabe.midRing.rotation.x = elapsed * 0.24;
      rightAstrolabe.innerRing.rotation.y = -elapsed * 0.32;
      rightAstrolabe.core.rotation.y = -elapsed * 0.4;
      rightAstrolabe.coreCage.rotation.z = elapsed * 0.28;

      crownRing.rotation.z = elapsed * 0.08;
      crownRing.rotation.y = Math.sin(elapsed * 0.22) * 0.2;
      haloRing.rotation.z = -elapsed * 0.11;

      // Update instanced golden particles (zero allocations)
      for (let i = 0; i < instanceCount; i++) {
        const p = particleData[i];
        p.y += p.speedY * delta;
        if (p.y > 7.2) {
          p.y = -7.2;
        }

        const swayX = Math.sin(elapsed * 0.7 + p.phase) * p.swayAmp;
        const parallaxOffset = (-p.z / 12) * 0.35;
        _dummy.position.set(
          p.x + swayX + smoothInput.x * parallaxOffset,
          p.y + smoothInput.y * parallaxOffset * 0.6,
          p.z
        );
        _dummy.rotation.set(
          elapsed * p.rotSpeedX + p.phase,
          elapsed * p.rotSpeedY + p.phase,
          0
        );
        const pulseScale =
          p.baseScale * (0.85 + 0.18 * Math.sin(elapsed * 1.4 + p.phase));
        _dummy.scale.setScalar(pulseScale);
        _dummy.updateMatrix();
        instancedParticles.setMatrixAt(i, _dummy.matrix);
      }
      instancedParticles.instanceMatrix.needsUpdate = true;

      // Gentle upward drift for golden dust
      const posAttr = dustGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        const idx = i * 3;
        arr[idx + 1] += (0.09 + (i % 5) * 0.02) * delta;
        arr[idx] += Math.sin(elapsed * 0.4 + dustPhases[i]) * 0.06 * delta;
        if (arr[idx + 1] > 8) {
          arr[idx + 1] = -8;
        }
      }
      posAttr.needsUpdate = true;

      // Subtle cinematic ray shimmer
      for (let i = 0; i < rayPlanes.length; i++) {
        const r = rayPlanes[i];
        const mat = r.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity =
          r.baseOpacity * (0.78 + 0.22 * Math.sin(elapsed * 0.55 + r.phase));
      }
    };

    const tick = () => {
      if (disposed) return;

      if (!paused) {
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        updateScene(delta, elapsed);
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      updateScene(0.016, 1.2);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);

      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints) {
          const renderable = obj as THREE.Mesh | THREE.Points;
          renderable.geometry?.dispose();
          if (Array.isArray(renderable.material)) {
            renderable.material.forEach((m) => m.dispose());
          } else {
            renderable.material?.dispose();
          }
        }
      });

      dustTexture.dispose();
      rayTexture.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]"
      aria-hidden="true"
    />
  );
}
