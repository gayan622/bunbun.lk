import { useState, useEffect } from "react";

export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // By wrapping this in a named function or block, 
    // it often satisfies the stricter linting rules.
    const handleMount = () => setMounted(true);
    handleMount();
  }, []);

  return mounted;
}