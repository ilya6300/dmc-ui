import type { RefObject } from "react";

export type ModalOriginPoint = { x: number; y: number };

export type ModalAnchor = RefObject<Element | null> | Element | null;

let lastPointer: ModalOriginPoint | null = null;
let pointerTracking = false;

function isInsideViewport(point: ModalOriginPoint): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return (
    point.x >= 0 &&
    point.y >= 0 &&
    point.x <= window.innerWidth &&
    point.y <= window.innerHeight
  );
}

/** Верхняя середина viewport — fallback, если курсора нет / он вне окна. */
export function topCenterOrigin(): ModalOriginPoint {
  if (typeof window === "undefined") {
    return { x: 0, y: 0 };
  }
  return { x: window.innerWidth / 2, y: 0 };
}

function onPointerDown(event: PointerEvent) {
  lastPointer = { x: event.clientX, y: event.clientY };
}

function onPointerMove(event: PointerEvent) {
  lastPointer = { x: event.clientX, y: event.clientY };
}

function onPointerOut(event: PointerEvent) {
  if (event.relatedTarget == null) {
    lastPointer = null;
  }
}

/** Запоминает позицию указателя для анимации открытия/закрытия. */
export function ensureModalPointerTracking() {
  if (pointerTracking || typeof window === "undefined") {
    return;
  }
  pointerTracking = true;
  window.addEventListener("pointerdown", onPointerDown, true);
  window.addEventListener("pointermove", onPointerMove, true);
  document.addEventListener("pointerout", onPointerOut, true);
}

export function resolveAnchorElement(anchor: ModalAnchor | undefined): Element | null {
  if (anchor == null) {
    return null;
  }
  if (typeof anchor === "object" && "current" in anchor) {
    return anchor.current;
  }
  return anchor;
}

/** Центр якоря или null, если элемента нет. */
export function resolveAnchorCenter(anchor: ModalAnchor | undefined): ModalOriginPoint | null {
  const element = resolveAnchorElement(anchor);
  if (!element || typeof element.getBoundingClientRect !== "function") {
    return null;
  }
  const rect = element.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

/**
 * Точка анимации: центр `anchor`, иначе курсор в viewport, иначе верхняя середина.
 */
export function resolveModalOrigin(anchor?: ModalAnchor): ModalOriginPoint {
  ensureModalPointerTracking();
  const fromAnchor = resolveAnchorCenter(anchor);
  if (fromAnchor) {
    return fromAnchor;
  }
  if (lastPointer && isInsideViewport(lastPointer)) {
    return { x: lastPointer.x, y: lastPointer.y };
  }
  return topCenterOrigin();
}

/** Смещение центра панели к точке origin (для translate на enter/exit). */
export function panelOffsetToOrigin(
  rect: Pick<DOMRect, "left" | "top" | "width" | "height">,
  origin: ModalOriginPoint,
): ModalOriginPoint {
  return {
    x: origin.x - (rect.left + rect.width / 2),
    y: origin.y - (rect.top + rect.height / 2),
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const MODAL_MOTION_MS = 400;

ensureModalPointerTracking();
