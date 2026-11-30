import { timing } from "../appConfig";
import { useEffect, useState } from "react";

/** The one live clock source for app experiences. */
export function useTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    const tick = () => {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, timing.secondMs - current.getMilliseconds());
    };
    const resync = () => {
      window.clearTimeout(timer);
      tick();
    };
    tick();
    document.addEventListener("visibilitychange", resync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", resync);
    };
  }, []);

  return now;
}
