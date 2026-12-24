declare module "./utils.js" {
  export function computeDepthMetres(progress: number, cameraRig: unknown): number;
  export function detectCapabilities(): {
    ceiling: string;
    isMobile: boolean;
    reducedMotion: boolean;
    iceMode: string;
    dpr: (width: number, height: number, pixelRatio: number) => number;
  };
}

declare module "./atmosphere.js" {
  export function createAtmosphere(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./caustics.js" {
  export function createCaustics(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./lightField.js" {
  export function createLightField(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./marineSnow.js" {
  export function createMarineSnow(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./waterline.js" {
  export function createWaterline(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./crystals.js" {
  export function createFrostSnapshotPass(opts: Record<string, unknown>): {
    dispose: () => void;
  };
  export function createShowcase(opts: Record<string, unknown>): {
    lookTargets: Array<{ position?: { clone: () => { x: number; y: number; z: number } } }>;
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./scrollCamera.js" {
  export function createCameraRig(opts: Record<string, unknown>): {
    instance: import("three").PerspectiveCamera;
    introActive: boolean;
    introLift: number;
    introOffset: {
      copy: (v: unknown) => { sub: (v: unknown) => unknown };
      set: (x: number, y: number, z: number) => unknown;
    };
    buildStops: (showcase: unknown) => void;
    getStartPosition: (out: unknown) => { x: number; y: number; z: number };
    getProgress: () => number;
    resize: () => void;
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
  export function createScrollEngine(opts: Record<string, unknown>): {
    progress: number;
    unlock: () => void;
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./fishSchool.js" {
  export function createFishSchool(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./goldfish.js" {
  export function createGoldfish(opts: Record<string, unknown>): {
    model: unknown;
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./shootingStars.js" {
  export function createShootingStars(opts: Record<string, unknown>): {
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}

declare module "./postprocessing.js" {
  export function createPostProcessing(opts: Record<string, unknown>): {
    pinch: number;
    volumetricRt: unknown;
    setShowcase: (showcase: unknown) => void;
    setFishModel: (model: unknown) => void;
    resize: () => void;
    update: (opts: Record<string, unknown>) => void;
    dispose: () => void;
  };
}
