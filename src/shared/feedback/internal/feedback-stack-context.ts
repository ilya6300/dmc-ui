import { createContext, useContext } from "react";

export type FeedbackStackContextValue = {
  remove: (messageId: number) => void;
};

export const FeedbackStackContext = createContext<FeedbackStackContextValue | null>(null);

export function useFeedbackStackContext() {
  return useContext(FeedbackStackContext);
}