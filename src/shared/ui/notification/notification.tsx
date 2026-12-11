import { useCallback, type CSSProperties, type ReactNode } from "react";
import { FeedbackCloseButton } from "../../feedback/internal/feedback-close-button";
import "../../feedback/internal/feedback-close.css";
import { FeedbackProgressBar } from "../../feedback/internal/feedback-progress-bar";
import { useFeedbackStackContext } from "../../feedback/internal/feedback-stack-context";
import { FeedbackSemanticIcon } from "../../feedback/internal/feedback-semantic-icon";
import type { FeedbackSemanticColor } from "../../feedback/internal/semantic-color";
import { useFeedbackTimer } from "../../feedback/internal/use-feedback-timer";
import { cls } from "../../lib";
import { Spinner } from "../spinner/spinner";
import { mergeStyle } from "../theme-context/tokens";
import "./notification.css";

export type NotificationProps = {
  title?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  color?: FeedbackSemanticColor;
  icon?: ReactNode;
  showIcon?: boolean;
  closable?: boolean;
  loading?: boolean;
  life?: number;
  sticky?: boolean;
  onClose?: () => void;
  onClick?: () => void;
  pauseOnHover?: boolean;
  showProgress?: boolean;
  style?: CSSProperties;
  _messageId?: number;
};

export type NotificationInput = Omit<NotificationProps, "_messageId">;

/** Toast `notification` (antd-style notice, не Alert). */
export function Notification({
  title,
  children,
  action,
  color = "primary",
  icon,
  showIcon,
  closable = true,
  loading = false,
  life,
  sticky = false,
  onClose,
  onClick,
  pauseOnHover = false,
  showProgress = false,
  style,
  _messageId,
}: NotificationProps) {
  const stack = useFeedbackStackContext();

  const handleDismiss = useCallback(() => {
    if (_messageId != null) {
      stack?.remove(_messageId);
    }
    onClose?.();
  }, [_messageId, onClose, stack]);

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

  const resolvedShowIcon = showIcon ?? (icon == null && !loading);
  const showClose = closable || (_messageId != null && stack != null);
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
        "dmc-notification",
        showProgressBar ? "dmc-notification--with-progress" : undefined,
      )}
      data-color={color}
      style={mergeStyle(style, onClick ? { cursor: "pointer" } : undefined)}
      onClick={onClick}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
    >
      {leading ? <div className="dmc-notification__icon">{leading}</div> : null}
      <div className="dmc-notification__body">
        {title ? <div className="dmc-notification__title">{title}</div> : null}
        {children ? <div className="dmc-notification__description">{children}</div> : null}
        {action ? (
          <div
            className="dmc-notification__action"
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {action}
          </div>
        ) : null}
      </div>
      {showClose ? (
        <div
          className="dmc-notification__close"
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <FeedbackCloseButton label="Закрыть" onClick={() => dismiss()} />
        </div>
      ) : null}
      {showProgressBar ? (
        <FeedbackProgressBar
          ratio={progressRatio}
          color={color}
          trackClassName="dmc-notification__progress-track"
          barClassName="dmc-notification__progress-bar"
        />
      ) : null}
    </div>
  );
}