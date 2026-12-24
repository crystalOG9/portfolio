import * as THREE from "three";

const HEAD_Z = 0.665;
const TAIL_Z = -1.235;
const LOCAL_LEN = 1.9;

export interface HeroFishHandle {
  update: (opts: {
    elapsed: number;
    delta: number;
    progress: number;
  }) => void;
  dispose: () => void;
}

/**
 * Lightweight ambient 3D goldfish gliding across the upper/header & right-side
 * hero space from the very first frame (while the main dive goldfish remains
 * inside Block 03 until the user scrolls deep).
 */
export function createHeroFish(
  fishSceneClone: THREE.Object3D,
  camera: THREE.PerspectiveCamera,
  reducedMotion: boolean
): HeroFishHandle {
  const container = new THREE.Group();
  container.name = "heroHeaderFish";

  const bodyGroup = new THREE.Group();
  container.add(bodyGroup);

  const swimUniforms = {
    uSwimTime: { value: 0 },
    uSwimAmp: { value: reducedMotion ? 0 : 0.11 },
  };

  const materialsToDispose: THREE.Material[] = [];
  const geometriesToDispose: THREE.BufferGeometry[] = [];

  // Normalize mesh transforms & add gentle spine-bend swimming shader
  fishSceneClone.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;

    const geo = mesh.geometry.clone();
    geometriesToDispose.push(geo);
    mesh.geometry = geo;

    const srcMat = Array.isArray(mesh.material)
      ? mesh.material[0]
      : mesh.material;
    const mat =
      srcMat instanceof THREE.MeshStandardMaterial
        ? srcMat.clone()
        : new THREE.MeshStandardMaterial({
            color: new THREE.Color("#f09a4e"),
            roughness: 0.48,
            metalness: 0.08,
          });

    mat.side = THREE.DoubleSide;
    mat.transparent = true;
    mat.opacity = 0.96;
    mat.emissive = new THREE.Color("#d96b27");
    mat.emissiveIntensity = 0.24;
    mat.roughness = 0.46;

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uSwimTime = swimUniforms.uSwimTime;
      shader.uniforms.uSwimAmp = swimUniforms.uSwimAmp;
      shader.vertexShader =
        `uniform float uSwimTime;\nuniform float uSwimAmp;\n` +
        shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        float tailFrac = clamp((${HEAD_Z.toFixed(3)} - transformed.z) / ${(HEAD_Z - TAIL_Z).toFixed(3)}, 0.0, 1.0);
        float bendEnv = tailFrac * tailFrac;
        transformed.x += sin(uSwimTime * 5.2 - tailFrac * 4.2) * uSwimAmp * bendEnv;
        `
      );
    };

    mesh.material = mat;
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    materialsToDispose.push(mat);
  });

  // Scale goldfish gracefully inside camera-local space
  const targetLen = 1.24;
  fishSceneClone.scale.setScalar(targetLen / LOCAL_LEN);
  bodyGroup.add(fishSceneClone);

  // Subtle dedicated key + cyan rim light attached to camera so fish glows cleanly
  const keyLight = new THREE.DirectionalLight(0xffdfb0, 1.9);
  keyLight.position.set(2.5, 4.0, 5.0);
  const rimLight = new THREE.DirectionalLight(0x5fd4c8, 1.15);
  rimLight.position.set(-4.0, 1.5, -2.0);
  container.add(keyLight);
  container.add(rimLight);

  camera.add(container);

  // Smooth pointer tracking (subtle nudge toward mouse across header/hero)
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointerMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointer.ty = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const curPos = new THREE.Vector3(2.2, 1.65, -7.8);
  const nextPos = new THREE.Vector3();
  const targetPos = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  let swimClock = 0;

  // Lazy path sweeping across header & open right hero stage (stays clear of left hero text)
  const samplePath = (t: number, out: THREE.Vector3) => {
    const aspect = camera.aspect || 1.6;
    const spreadX = Math.min(3.4, 1.75 * aspect);
    const x =
      aspect * 1.28 +
      Math.sin(t * 0.24) * spreadX * 0.44 +
      Math.cos(t * 0.13) * spreadX * 0.22;
    const y = 1.72 + Math.sin(t * 0.41) * 0.68 + Math.cos(t * 0.17) * 0.24;
    const z = -9.2 + Math.cos(t * 0.24) * 1.4;
    return out.set(x, y, z);
  };

  samplePath(0, curPos);
  bodyGroup.position.copy(curPos);

  return {
    update({ elapsed, delta, progress }) {
      const dt = Math.min(Math.max(delta, 0), 50) / 1000;
      const t = elapsed / 1000;
      if (!reducedMotion) {
        swimClock += dt;
        swimUniforms.uSwimTime.value = swimClock;
      }

      // Gently fade out once scrolled deep past hero into Block 03 dive
      const fade = 1 - Math.max(0, Math.min(1, (progress - 0.14) / 0.16));
      if (fade <= 0.01) {
        container.visible = false;
        return;
      }
      container.visible = true;

      for (const mat of materialsToDispose) {
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.opacity = 0.96 * fade;
        }
      }

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 2.5);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 2.5);

      const pathTime = reducedMotion ? 0.6 : t;
      samplePath(pathTime, targetPos);
      // Bias slightly toward pointer while staying naturally near header/right area
      targetPos.x += pointer.x * 0.65;
      targetPos.y += pointer.y * 0.38;

      if (reducedMotion) {
        curPos.copy(targetPos);
        samplePath(pathTime + 0.08, nextPos);
      } else {
        curPos.lerp(targetPos, Math.min(1, dt * 1.8));
        samplePath(pathTime + 0.18, nextPos);
        nextPos.x += pointer.x * 0.65;
        nextPos.y += pointer.y * 0.38;
      }

      bodyGroup.position.copy(curPos);

      // Keep nose (+Z) facing smoothly forward along swimming tangent
      const dir = nextPos.sub(curPos);
      if (dir.lengthSq() > 1e-5) {
        const lookMat = new THREE.Matrix4().lookAt(
          curPos,
          curPos.clone().add(dir),
          upVec
        );
        const desiredQ = new THREE.Quaternion().setFromRotationMatrix(lookMat);
        // Correct lookAt (-Z forward) to goldfish (+Z forward) by flipping Y 180deg
        const flipY = new THREE.Quaternion().setFromAxisAngle(upVec, Math.PI);
        desiredQ.multiply(flipY);
        bodyGroup.quaternion.slerp(desiredQ, Math.min(1, dt * 3.2));
      }
    },
    dispose() {
      window.removeEventListener("pointermove", onPointerMove);
      camera.remove(container);
      for (const g of geometriesToDispose) g.dispose();
      for (const m of materialsToDispose) m.dispose();
    },
  };
}
