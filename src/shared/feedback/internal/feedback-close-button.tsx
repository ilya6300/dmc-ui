import type { MouseEvent } from "react";
import { cls } from "../../lib";

export function FeedbackCloseButton({
  onClick,
  label,
  className,
}: {
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cls("dmc-feedback-close-btn", className)}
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