import type { CSSProperties, ReactNode } from "react";
import { mergeStyle } from "../../lib";

export type SiteModalHeaderProps = {
  title?: ReactNode;
  titleId?: string;
  toolbar?: ReactNode;
  toolbarWrap?: boolean;
  style?: CSSProperties;
};

export function SiteModalHeader({
  title,
  titleId,
  toolbar,
  toolbarWrap = true,
  style,
}: SiteModalHeaderProps) {
  return (
    <header className="dmc-ui-modal-header" style={mergeStyle(undefined, style)}>
      <h2 id={titleId} className="dmc-ui-modal-header-title">
        {title}
      </h2>
      {toolbar
        ? toolbarWrap
          ? <div className="dmc-ui-modal-header-toolbar">{toolbar}</div>
          : toolbar
        : null}
    </header>
  );
}