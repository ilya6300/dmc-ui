import type { FeedbackSemanticColor } from "./semantic-color";

export function FeedbackProgressBar({
  ratio,
  color,
  trackClassName,
  barClassName,
}: {
  ratio: number;
  color: FeedbackSemanticColor;
  trackClassName: string;
  barClassName: string;
}) {
  return (
    <div className={trackClassName} aria-hidden="true">
      <div
        className={barClassName}
        data-color={color}
        style={{ width: `${Math.max(0, Math.min(1, ratio)) * 100}%` }}
      />
    </div>
  );
}