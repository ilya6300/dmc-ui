import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type TransitionEvent,
} from "react";
import { createPortal } from "react-dom";
import { cls, mergeStyle } from "../../lib";
import { useTheme } from "../../hooks/use-theme";
import { Button } from "../button";
import { SideDrawerCloseButton } from "../side-drawer/side-drawer";
import "./modal.css";
import {
  ensureModalPointerTracking,
  MODAL_MOTION_MS,
  panelOffsetToOrigin,
  resolveModalOrigin,
  type ModalAnchor,
  type ModalOriginPoint,
} from "./origin";
import {
  MODAL_MIN_HEIGHT,
  MODAL_MIN_WIDTH,
  normalizeResizeEdges,
  parseSizePx,
  toCssSize,
  type ModalResize,
  type ModalResizeEdge,
} from "./resize";

export type { ModalResize, ModalResizeEdge };
export type { ModalAnchor, ModalOriginPoint };

export type ModalProps = {
  open?: boolean;
  onClose?: () => void;
  title?: ReactNode;
  titleId?: string;
  children?: ReactNode;
  footer?: ReactNode;
  onSave?: () => void;
  onApply?: () => void;
  onCancel?: () => void;
  okText?: string;
  applyText?: string;
  cancelText?: string;
  confirmLoading?: boolean;
  width?: number | string;
  height?: number | string;
  centered?: boolean;
  mask?: boolean;
  maskClosable?: boolean;
  keyboard?: boolean;
  destroyOnClose?: boolean;
  zIndex?: number;
  resize?: ModalResize;
  draggable?: boolean;
  /** Начальная точка анимации (центр элемента). Без неё — курсор / верхняя середина. */
  anchor?: ModalAnchor;
  style?: CSSProperties;
  bodyStyle?: CSSProperties;
  maskStyle?: CSSProperties;
  wrapStyle?: CSSProperties;
  closable?: boolean;
};

type PanelBox = { left: number; top: number; width: number; height: number };

type DragState = {
  kind: "drag";
  startX: number;
  startY: number;
  origin: PanelBox;
};

type ResizeState = {
  kind: "resize";
  edge: ModalResizeEdge;
  startX: number;
  startY: number;
  origin: PanelBox;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function buildAutoFooter(props: {
  onSave?: () => void;
  onApply?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  okText?: string;
  applyText?: string;
  cancelText?: string;
  confirmLoading?: boolean;
}): ReactNode | null {
  const {
    onSave,
    onApply,
    onCancel,
    onClose,
    okText = "Сохранить",
    applyText = "Применить",
    cancelText = "Отменить",
    confirmLoading = false,
  } = props;

  if (!onSave && !onApply && !onCancel) {
    return null;
  }

  const showCancel = onCancel != null || onSave != null || onApply != null;
  const handleCancel = () => {
    (onCancel ?? onClose)?.();
  };

  return (
    <div className="dmc-modal-footer">
      {showCancel ? (
        <Button variant="outline" onClick={handleCancel} disabled={confirmLoading}>
          {cancelText}
        </Button>
      ) : null}
      {onApply ? (
        <Button variant="outline" color="primary" onClick={onApply} loading={confirmLoading}>
          {applyText}
        </Button>
      ) : null}
      {onSave ? (
        <Button onClick={onSave} loading={confirmLoading}>
          {okText}
        </Button>
      ) : null}
    </div>
  );
}

function applyResize(origin: PanelBox, edge: ModalResizeEdge, dx: number, dy: number): PanelBox {
  let { left, top, width, height } = origin;
  if (edge.includes("e")) {
    width = Math.max(MODAL_MIN_WIDTH, origin.width + dx);
  }
  if (edge.includes("s")) {
    height = Math.max(MODAL_MIN_HEIGHT, origin.height + dy);
  }
  if (edge.includes("w")) {
    width = Math.max(MODAL_MIN_WIDTH, origin.width - dx);
    left = origin.left + (origin.width - width);
  }
  if (edge.includes("n")) {
    height = Math.max(MODAL_MIN_HEIGHT, origin.height - dy);
    top = origin.top + (origin.height - height);
  }
  left = clamp(left, 0, Math.max(0, window.innerWidth - width));
  top = clamp(top, 0, Math.max(0, window.innerHeight - height));
  return { left, top, width, height };
}

function motionOffsetVars(panel: HTMLElement, origin: ModalOriginPoint): CSSProperties {
  const rect = panel.getBoundingClientRect();
  const offset = panelOffsetToOrigin(rect, origin);
  return {
    ["--dmc-modal-dx" as string]: `${offset.x}px`,
    ["--dmc-modal-dy" as string]: `${offset.y}px`,
  };
}

export function Modal({
  open = false,
  onClose,
  title,
  titleId: titleIdProp,
  children,
  footer,
  onSave,
  onApply,
  onCancel,
  okText,
  applyText,
  cancelText,
  confirmLoading = false,
  width = 520,
  height,
  centered = true,
  mask = true,
  maskClosable = true,
  keyboard = true,
  destroyOnClose = false,
  zIndex = 1000,
  resize = false,
  draggable = false,
  anchor,
  style,
  bodyStyle,
  maskStyle,
  wrapStyle,
  closable = true,
}: ModalProps) {
  const { colors } = useTheme();
  const generatedId = useId();
  const titleId = titleIdProp ?? generatedId;
  const panelRef = useRef<HTMLDivElement>(null);
  const originRef = useRef<ModalOriginPoint>({ x: 0, y: 0 });
  const prevOpenRef = useRef(open);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [exitPending, setExitPending] = useState(false);
  const [originVars, setOriginVars] = useState<CSSProperties>({});
  const [box, setBox] = useState<PanelBox | null>(null);
  const interactionRef = useRef<DragState | ResizeState | null>(null);

  const resizeEdges = normalizeResizeEdges(resize);
  // entered при open=false — ещё не стартовал exitPending (до layout): не гасить display
  const active = open || exiting || exitPending || (!open && entered);

  useEffect(() => {
    ensureModalPointerTracking();
  }, []);

  // open/close — в layout, иначе один кадр active=false (display:none + scroll) → мигание
  useLayoutEffect(() => {
    if (open) {
      // Заморозить origin (anchor или курсор); закрытие уходит туда же
      originRef.current = resolveModalOrigin(anchor);
      setExitPending(false);
      setExiting(false);
      setEntered(false);
      setBox(null);
    } else if (prevOpenRef.current) {
      setExitPending(true);
    }
    prevOpenRef.current = open;
  }, [open, anchor]);

  useLayoutEffect(() => {
    if (!open || exiting || exitPending) {
      return undefined;
    }
    const panel = panelRef.current;
    if (!panel) {
      return undefined;
    }
    // Финальный rect без transform → offset «из курсора к центру панели»
    panel.style.transition = "none";
    panel.style.transform = "none";
    panel.style.opacity = "0";
    void panel.offsetWidth;
    const vars = motionOffsetVars(panel, originRef.current);
    const dx = String((vars as Record<string, string>)["--dmc-modal-dx"] ?? "0px");
    const dy = String((vars as Record<string, string>)["--dmc-modal-dy"] ?? "0px");
    panel.style.setProperty("--dmc-modal-dx", dx);
    panel.style.setProperty("--dmc-modal-dy", dy);
    setOriginVars(vars);
    // Стартовый кадр: панель у точки курсора (иначе браузер схлопывает transition)
    panel.style.transform = `translate(${dx}, ${dy}) scale(0.05)`;
    panel.style.opacity = "0";
    void panel.offsetWidth;
    panel.style.transition = "";

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        panel.style.transform = "";
        panel.style.opacity = "";
        setEntered(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [open, exiting, exitPending, width, height, centered]);

  useLayoutEffect(() => {
    if (!exitPending) {
      return undefined;
    }
    // Ещё не доиграли enter — закрыть без анимации
    if (!entered) {
      setExitPending(false);
      setExiting(false);
      setEntered(false);
      setBox(null);
      return undefined;
    }
    const panel = panelRef.current;
    // Если панель двигали — пересчитать offset к замороженному origin открытия.
    // Иначе оставить dx/dy с открытия (симметрия open↔close).
    if (panel && box != null) {
      const prevTransform = panel.style.transform;
      const prevTransition = panel.style.transition;
      panel.style.transition = "none";
      panel.style.transform = "none";
      void panel.offsetWidth;
      const vars = motionOffsetVars(panel, originRef.current);
      panel.style.transform = prevTransform;
      panel.style.transition = prevTransition;
      const dx = String((vars as Record<string, string>)["--dmc-modal-dx"] ?? "0px");
      const dy = String((vars as Record<string, string>)["--dmc-modal-dy"] ?? "0px");
      panel.style.setProperty("--dmc-modal-dx", dx);
      panel.style.setProperty("--dmc-modal-dy", dy);
      setOriginVars(vars);
      void panel.offsetWidth;
    } else if (panel) {
      void panel.offsetWidth;
    }
    setEntered(false);
    setExiting(true);
    setExitPending(false);
    return undefined;
  }, [exitPending, entered, box]);

  useEffect(() => {
    if (!exiting) {
      return undefined;
    }
    const timeout = window.setTimeout(() => {
      setExiting(false);
      setBox(null);
    }, MODAL_MOTION_MS + 50);
    return () => window.clearTimeout(timeout);
  }, [exiting]);

  useEffect(() => {
    if (!active) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [active]);

  useEffect(() => {
    if (!open || !keyboard || !onClose) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, keyboard, onClose]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const state = interactionRef.current;
      if (!state) {
        return;
      }
      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;
      if (state.kind === "drag") {
        const next: PanelBox = {
          ...state.origin,
          left: clamp(state.origin.left + dx, 0, Math.max(0, window.innerWidth - state.origin.width)),
          top: clamp(state.origin.top + dy, 0, Math.max(0, window.innerHeight - state.origin.height)),
        };
        setBox(next);
        return;
      }
      setBox(applyResize(state.origin, state.edge, dx, dy));
    };

    const onPointerUp = () => {
      interactionRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  if (!active && destroyOnClose) {
    return null;
  }

  if (typeof document === "undefined") {
    return null;
  }

  const hidden = !active;

  const finishExit = () => {
    if (!exiting) {
      return;
    }
    setExiting(false);
    setBox(null);
  };

  const handlePanelTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.propertyName !== "transform" && event.propertyName !== "opacity") {
      return;
    }
    if (!open && exiting) {
      finishExit();
    }
  };

  const capturePanelBox = (): PanelBox | null => {
    const panel = panelRef.current;
    if (!panel) {
      return null;
    }
    const rect = panel.getBoundingClientRect();
    return {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  };

  const startDrag = (event: ReactPointerEvent) => {
    if (!draggable || event.button !== 0 || !open || exiting) {
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("button")) {
      return;
    }
    const origin = box ?? capturePanelBox();
    if (!origin) {
      return;
    }
    event.preventDefault();
    interactionRef.current = {
      kind: "drag",
      startX: event.clientX,
      startY: event.clientY,
      origin,
    };
    setBox(origin);
  };

  const startResize = (edge: ModalResizeEdge) => (event: ReactPointerEvent) => {
    if (event.button !== 0 || !open || exiting) {
      return;
    }
    const origin = box ?? capturePanelBox();
    if (!origin) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    interactionRef.current = {
      kind: "resize",
      edge,
      startX: event.clientX,
      startY: event.clientY,
      origin,
    };
    setBox(origin);
  };

  const handleMaskClick = () => {
    if (maskClosable && onClose && open && !exiting) {
      onClose();
    }
  };

  const stopPanelClick = (event: ReactMouseEvent) => {
    event.stopPropagation();
  };

  const autoFooter =
    footer === undefined
      ? buildAutoFooter({
          onSave,
          onApply,
          onCancel,
          onClose,
          okText,
          applyText,
          cancelText,
          confirmLoading,
        })
      : null;
  const resolvedFooter = footer === undefined ? autoFooter : footer;

  const positioned = box != null;
  const motionVisible = entered && !exiting;
  const panelStyle = positioned
    ? mergeStyle(
        {
          position: "fixed",
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          margin: 0,
          background: colors.surface,
          color: colors.textPrimary,
        },
        originVars,
        style,
      )
    : mergeStyle(
        {
          width: toCssSize(width, 520),
          height: height != null ? toCssSize(height, parseSizePx(height, MODAL_MIN_HEIGHT)) : undefined,
          background: colors.surface,
          color: colors.textPrimary,
        },
        originVars,
        style,
      );

  const content = (
    <div
      className="dmc-modal-root"
      style={mergeStyle({ zIndex }, hidden && { display: "none" })}
      aria-hidden={hidden || undefined}
    >
      {mask ? (
        <div
          className={cls("dmc-modal-mask", motionVisible ? "dmc-modal-mask--visible" : undefined)}
          style={maskStyle}
          onClick={handleMaskClick}
        />
      ) : null}
      <div
        className={cls(
          "dmc-modal-wrap",
          centered && !positioned ? "dmc-modal-wrap--centered" : undefined,
        )}
        style={wrapStyle}
        onClick={mask ? handleMaskClick : undefined}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title != null ? titleId : undefined}
          className={cls("dmc-modal-panel", motionVisible ? "dmc-modal-panel--visible" : undefined)}
          onClick={stopPanelClick}
          onTransitionEnd={handlePanelTransitionEnd}
          style={panelStyle}
        >
          {title != null || closable ? (
            <div
              className={cls("dmc-modal-header", draggable ? "dmc-modal-header--draggable" : undefined)}
              onPointerDown={startDrag}
            >
              {title != null ? (
                <h2 id={titleId} className="dmc-modal-title" style={{ color: colors.textPrimary }}>
                  {title}
                </h2>
              ) : (
                <span />
              )}
              {closable && onClose ? <SideDrawerCloseButton onClick={onClose} /> : null}
            </div>
          ) : null}
          <div className="dmc-modal-body" style={bodyStyle}>
            {children}
          </div>
          {resolvedFooter}
          {resizeEdges.map((edge) => (
            <div
              key={edge}
              className={cls("dmc-modal-resize", `dmc-modal-resize--${edge}`)}
              onPointerDown={startResize(edge)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
