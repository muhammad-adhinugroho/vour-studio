import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Lets a control render as a working link until its script is ready.
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
