import React from "react";
import { mergeStyle } from "./tokens.js";

export function SiteModalHeader({
  title,
  titleId,
  toolbar,
  toolbarWrap = true,
  style,
}) {
  return (
    <header
      className="dmc-ui-modal-header"
      style={mergeStyle(undefined, style)}
    >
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
