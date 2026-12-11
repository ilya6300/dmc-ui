/** Метрики из style.css (:root) и scale.css — read-only для useTheme. */

import {
  parseRootMetrics,
  parseScaleSizes,
  type ControlMetrics,
  type RootMetrics,
  type ScaleSizeKey,
  type SizeScale,
} from "./parse-style-css";
import { scaleCss, styleCss } from "./theme-css-modules";

export type { ControlMetrics, RootMetrics, ScaleSizeKey, SizeScale };

export const rootMetrics: RootMetrics = parseRootMetrics(styleCss, scaleCss);

export const controlSizes: Record<ScaleSizeKey, ControlMetrics> = parseScaleSizes(scaleCss);
