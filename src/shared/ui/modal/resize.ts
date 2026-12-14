export type ModalResizeEdge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
export type ModalResize = boolean | ModalResizeEdge | ModalResizeEdge[];

export const ALL_RESIZE_EDGES: readonly ModalResizeEdge[] = [
  "n",
  "s",
  "e",
  "w",
  "ne",
  "nw",
  "se",
  "sw",
];

export const MODAL_MIN_WIDTH = 280;
export const MODAL_MIN_HEIGHT = 160;

export function normalizeResizeEdges(resize: ModalResize | undefined): ModalResizeEdge[] {
  if (!resize) {
    return [];
  }
  if (resize === true) {
    return [...ALL_RESIZE_EDGES];
  }
  if (typeof resize === "string") {
    return ALL_RESIZE_EDGES.includes(resize) ? [resize] : [];
  }
  return resize.filter((edge) => ALL_RESIZE_EDGES.includes(edge));
}

export function toCssSize(value: number | string | undefined, fallback: number): string {
  if (value == null) {
    return `${fallback}px`;
  }
  return typeof value === "number" ? `${value}px` : value;
}

export function parseSizePx(value: number | string | undefined, fallback: number): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return fallback;
}