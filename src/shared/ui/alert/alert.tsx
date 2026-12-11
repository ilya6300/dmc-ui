import { useCallback, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { FeedbackProgressBar } from "../../feedback/internal/feedback-progress-bar";
import { FeedbackSemanticIcon } from "../../feedback/internal/feedback-semantic-icon";
import type { FeedbackSemanticColor } from "../../feedback/internal/semantic-color";
import { useFeedbackTimer } from "../../feedback/internal/use-feedback-timer";
import { cls } from "../../lib";
import { Spinner } from "../spinner/spinner";
import { mergeStyle } from "../theme-context/tokens";
import "./alert.css";

export type AlertColor = FeedbackSemanticColor;
export type AlertVariant = "tonal" | "outline" | "filled";

export type AlertProps = {
  title?: ReactNode;
  children?: ReactNode;
  color?: AlertColor;
  variant?: AlertVariant;
  icon?: ReactNode;
  showIcon?: boolean;
  action?: ReactNode;
  banner?: boolean;
  closable?: boolean;
  onClose?: () => void;
  onClick?: () => void;
  life?: number;
  sticky?: boolean;
  loading?: boolean;
  pauseOnHover?: boolean;
  showProgress?: boolean;
  style?: CSSProperties;
};

function AlertCloseButton({
  onClick,
  label,
}: {
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      className="dmc-alert__close-btn"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

/** Блок обратной связи на странице (не toast). */
export function Alert({
  title,
  children,
  color = "primary",
  variant = "tonal",
  icon,
  showIcon,
  action,
  banner = false,
  closable = false,
  onClose,
  onClick,
  life,
  sticky = false,
  loading = false,
  pauseOnHover = false,
  showProgress = false,
  style,
}: AlertProps) {
  const handleDismiss = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const { visible, dismiss, progressRatio, handlePause, handleResume, showProgressBar } =
    useFeedbackTimer({
      life,
      sticky,
      pauseOnHover,
      showProgress,
      onDismiss: handleDismiss,
    });

  if (!visible) {
    return null;
  }

  const resolvedShowIcon = showIcon ?? (banner ? true : false);
  const body = children ?? null;
  const leading = loading ? (
    <Spinner size={18} thickness={4} />
  ) : icon ? (
    icon
  ) : resolvedShowIcon ? (
    <FeedbackSemanticIcon color={color} />
  ) : null;

  return (
    <div
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      className={cls(
        "dmc-alert",
        banner ? "dmc-alert--banner" : undefined,
        showProgressBar ? "dmc-alert--with-progress" : undefined,
      )}
      data-color={color}
      data-variant={variant}
      style={mergeStyle(style, onClick ? { cursor: "pointer" } : undefined)}
      onClick={onClick}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
    >
      {leading ? <div className="dmc-alert__icon">{leading}</div> : null}
      <div className="dmc-alert__body">
        {title ? <div className="dmc-alert__title">{title}</div> : null}
        {body ? <div className="dmc-alert__description">{body}</div> : null}
        {action ? (
          <div
            className="dmc-alert__action"
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {action}
          </div>
        ) : null}
      </div>
      {closable ? (
        <div
          className="dmc-alert__close"
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <AlertCloseButton label="Закрыть" onClick={() => dismiss()} />
        </div>
      ) : null}
      {showProgressBar ? (
        <FeedbackProgressBar
          ratio={progressRatio}
          color={color}
          trackClassName="dmc-alert__progress-track"
          barClassName="dmc-alert__progress-bar"
        />
      ) : null}
    </div>
  );
}