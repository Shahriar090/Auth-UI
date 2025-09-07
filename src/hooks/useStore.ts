import { useEffect, useState } from "react";

/**
 * This hook fixes hydration when using persist to save hook data to localStorage
 */
export const useStore = <T, F>(
  store: (callback: (state: T) => unknown) => unknown,
  callback: (state: T) => F,
) => {
  const result = store(callback) as F;
  const [data, setData] = useState<F>();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setData(result);
    setIsHydrated(true);
  }, [result]);

  // Return undefined during SSR and initial hydration to prevent mismatch
  if (!isHydrated) {
    return undefined;
  }

  return data;
};
