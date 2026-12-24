import { useEffect, useState } from "react";

export function usePresence(open: boolean, leaves: number) {
  const [kept, setKept] = useState(open);
  useEffect(() => {
    if (open) return setKept(true);
    const timer = setTimeout(() => setKept(false), leaves);
    return () => clearTimeout(timer);
  }, [open, leaves]);
  return open || kept;
}
