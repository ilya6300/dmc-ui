import { useCallback, type CSSProperties, type ReactNode } from "react";
import { FeedbackProgressBar } from "../../feedback/internal/feedback-progress-bar";
import { useFeedbackStackContext } from "../../feedback/internal/feedback-stack-context";
import { FeedbackSemanticIcon } from "../../feedback/internal/feedback-semantic-icon";
import type { FeedbackSemanticColor } from "../../feedback/internal/semantic-color";
import { useFeedbackTimer } from "../../feedback/internal/use-feedback-timer";
import { cls } from "../../lib";
import { Spinner } from "../spinner/spinner";
import { mergeStyle } from "../theme-context/tokens";
import "./message.css";

export type MessageProps = {
  children: ReactNode;
  color?: FeedbackSemanticColor;
  icon?: ReactNode;
  showIcon?: boolean;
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

export type MessageInput = Omit<MessageProps, "_messageId">;

/** Toast `message` (antd-style notice, не Alert). */
export function Message({
  children,
  color = "primary",
  icon,
  showIcon,
  loading = false,
  life,
  sticky = false,
  onClose,
  onClick,
  pauseOnHover = false,
  showProgress = false,
  style,
  _messageId,
}: MessageProps) {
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
  const leading = loading ? (
    <Spinner size={18} thickness={4} />
  ) : icon ? (
    icon
  ) : resolvedShowIcon ? (
    <FeedbackSemanticIcon color={color} />
  ) : null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cls("dmc-message", showProgressBar ? "dmc-message--with-progress" : undefined)}
      data-color={color}
      style={mergeStyle(style, onClick ? { cursor: "pointer" } : undefined)}
      onClick={onClick}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
    >
      {leading ? <div className="dmc-message__icon">{leading}</div> : null}
      <div className="dmc-message__content">{children}</div>
      {showProgressBar ? (
        <FeedbackProgressBar
          ratio={progressRatio}
          color={color}
          trackClassName="dmc-message__progress-track"
          barClassName="dmc-message__progress-bar"
        />
      ) : null}
    </div>
  );
}