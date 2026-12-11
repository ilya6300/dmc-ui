import type { ThemeChoice } from "./themes";

export type ThemeUpdate = ThemeChoice | ((current: ThemeChoice) => ThemeChoice);