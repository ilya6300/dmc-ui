import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cls, mergeStyle } from "../../lib";
import { useTheme } from "../../hooks/use-theme";
import { Button } from "../button";
import { SideDrawerCloseButton } from "../side-drawer/side-drawer";
import "./modal.css";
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
  const [entered, setEntered] = useState(false);
  const [box, setBox] = useState<PanelBox | null>(null);
  const interactionRef = useRef<DragState | ResizeState | null>(null);

  const resizeEdges = normalizeResizeEdges(resize);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      setBox(null);
      return undefined;
    }
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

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

  if (!open && destroyOnClose) {
    return null;
  }

  if (typeof document === "undefined") {
    return null;
  }

  const hidden = !open;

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
    if (!draggable || event.button !== 0) {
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
    if (event.button !== 0) {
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
    if (maskClosable && onClose) {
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
  const panelStyle = positioned
    ? mergeStyle(
        {
          position: "fixed",
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          margin: 0,
          background: colors.bgCard,
          color: colors.textPrimary,
        },
        style,
      )
    : mergeStyle(
        {
          width: toCssSize(width, 520),
          height: height != null ? toCssSize(height, parseSizePx(height, MODAL_MIN_HEIGHT)) : undefined,
          background: colors.bgCard,
          color: colors.textPrimary,
        },
        style,
      );

  const content = (
    <div
      className="dmc-modal-root"
      style={mergeStyle({ zIndex }, hidden && { display: "none" })}
      aria-hidden={hidden || undefined}
    >
      {mask ? <div className="dmc-modal-mask" style={maskStyle} onClick={handleMaskClick} /> : null}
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
          className={cls("dmc-modal-panel", entered && open ? "dmc-modal-panel--enter" : undefined)}
          onClick={stopPanelClick}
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
