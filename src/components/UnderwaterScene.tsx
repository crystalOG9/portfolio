"use client";

import React, { useEffect, useRef } from "react";
import {
  mountUnderwaterScene,
  type UnderwaterHandle,
} from "@/lib/underwater/initUnderwater";

export function UnderwaterScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let handle: UnderwaterHandle | null = null;

    mountUnderwaterScene(canvas, () => cancelled)
      .then((mounted) => {
        if (cancelled) {
          mounted?.dispose();
          return;
        }
        handle = mounted;
      })
      .catch((err) => {
        console.error("Underwater scene failed to initialize:", err);
      });

    return () => {
      cancelled = true;
      handle?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="webgl underwater-canvas"
      aria-hidden="true"
    />
  );
}
