import { createContext, useContext } from "react";

export type LayoutAnimateContextValue = {
  animate: boolean;
};

export const LayoutAnimateContext = createContext<LayoutAnimateContextValue>({ animate: false });

export function useLayoutAnimateContext() {
  return useContext(LayoutAnimateContext);
}