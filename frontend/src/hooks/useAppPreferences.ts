import { useEffect, useState } from "react";
import { readPreferences, savePreferences } from "../preferences";
import { artScenes, atmosphereScenes, cities, defaults, faces, validZone } from "../appConfig";
import { isClockDesign, type ClockDesign } from "../clockDesigns";

export function useAppPreferences() {
  const q = new URLSearchParams(location.search);
  const [saved] = useState(readPreferences);
  const [remember, setRemember] = useState(saved !== null);
  const selectedZone = q.get("zone") ?? saved?.zone;
  const [zone, setZone] = useState(typeof selectedZone === "string" && validZone(selectedZone) ? selectedZone : cities[0][1]);
  const initialScene = q.get("scene") ?? saved?.scene;
  const [scene, setScene] = useState<string>(atmosphereScenes.find(x => x === initialScene) || defaults.scene);
  const initialArt = q.get("art") ?? (q.has("scene") ? initialScene : saved?.art ?? initialScene);
  const [art, setArt] = useState<string>(artScenes.find(x => x === initialArt) || defaults.art);
  const [face, setFace] = useState<string>(faces.find(x => x === (q.get("face") ?? saved?.face)) || defaults.face);
  const selectedClock = q.get("clock") ?? saved?.clock ?? null;
  const [clockDesign, setClockDesign] = useState<ClockDesign>(isClockDesign(selectedClock) ? selectedClock : defaults.clock);
  const [stars, setStars] = useState(() =>
    q.has("stars") ? q.get("stars") !== "0" : typeof saved?.stars === "boolean" ? saved.stars : defaults.stars,
  );
  const [pulseEnabled, setPulseEnabled] = useState(() =>
    q.has("pulse") ? q.get("pulse") === "1" : typeof saved?.pulse === "boolean" ? saved.pulse : defaults.pulse,
  );
  useEffect(() => {
    savePreferences(remember ? { zone, scene, art, face, clock: clockDesign, stars, pulse: pulseEnabled } : null);
  }, [remember, zone, scene, art, face, clockDesign, stars, pulseEnabled]);

  return { remember, setRemember, zone, setZone, scene, setScene, art, setArt, face, setFace, clockDesign, setClockDesign, stars, setStars, pulseEnabled, setPulseEnabled };
}
