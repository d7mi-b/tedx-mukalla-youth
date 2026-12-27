export const FRAME_SRC = "/assets/image-frame.png";
export const CANVAS_SIZE = 1080;
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;
export const ZOOM_STEP = 0.05;

export interface ViewState {
  zoom: number;
  x: number;
  y: number;
}

export const INITIAL_VIEW: ViewState = { zoom: 1, x: 0, y: 0 };

const clamp = (value: number, limit: number) =>
  Math.min(limit, Math.max(-limit, value));

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

export function getFittedImage(img: HTMLImageElement, view: ViewState, canvasSize = CANVAS_SIZE) {
  const scale =
    Math.max(canvasSize / img.width, canvasSize / img.height) * view.zoom;
  const width = img.width * scale;
  const height = img.height * scale;
  const maxX = Math.max(0, (width - canvasSize) / 2);
  const maxY = Math.max(0, (height - canvasSize) / 2);
  const clampedX = clamp(view.x, maxX);
  const clampedY = clamp(view.y, maxY);

  return {
    width,
    height,
    clampedX,
    clampedY,
    x: (canvasSize - width) / 2 + clampedX,
    y: (canvasSize - height) / 2 + clampedY,
  };
}

export function renderFramedCanvas(
  canvas: HTMLCanvasElement,
  baseImg: HTMLImageElement | null,
  frameImg: HTMLImageElement | null,
  view: ViewState,
  canvasSize = CANVAS_SIZE,
  clipPath?: string
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, canvasSize, canvasSize);

  if (baseImg) {
    const { x, y, width, height } = getFittedImage(baseImg, view, canvasSize);
    ctx.save();
    if (clipPath) ctx.clip(new Path2D(clipPath));
    ctx.drawImage(baseImg, x, y, width, height);
    ctx.restore();
  }

  if (frameImg) {
    ctx.drawImage(frameImg, 0, 0, canvasSize, canvasSize);
  }
}
