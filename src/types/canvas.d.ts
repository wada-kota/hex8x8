// src/types/canvas.d.ts
declare module 'canvas' {
  export type CanvasRenderingContext2D = globalThis.CanvasRenderingContext2D;

  export function createCanvas(
    width: number,
    height: number,
  ): {
    getContext(type: '2d'): CanvasRenderingContext2D | null;
    toBuffer(mimeType?: string): Buffer;
  };
}
