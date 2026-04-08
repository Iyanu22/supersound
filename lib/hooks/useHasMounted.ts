import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useHasMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,   // client snapshot — always true on client
    () => false   // server snapshot — always false on server
  );
}