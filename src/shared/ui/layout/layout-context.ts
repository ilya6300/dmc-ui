import { createContext, useContext } from "react";

export type LayoutAnimateContextValue = {
  animate: boolean;
};

export const LayoutAnimateContext = createContext<LayoutAnimateContextValue>({ animate: false });

export function useLayoutAnimateContext() {
  return useContext(LayoutAnimateContext);
}

export type LayoutSiderContextValue = {
  addSider: (id: string) => void;
  removeSider: (id: string) => void;
};

export const LayoutSiderContext = createContext<LayoutSiderContextValue | null>(null);

export function useLayoutSiderContext() {
  return useContext(LayoutSiderContext);
}
