import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "jonnie:liked-artworks";

function readInitial(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

/**
 * Tracks which artworks the visitor has liked and persists the set to
 * localStorage so the choice survives reloads.
 */
export function useLikes() {
  const [likes, setLikes] = useState<Record<string, boolean>>(readInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(likes));
    } catch {
      // Ignore write failures (e.g. private mode); UI still works in-session.
    }
  }, [likes]);

  const toggle = useCallback((id: string) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const likedCount = Object.values(likes).filter(Boolean).length;

  return { likes, toggle, likedCount };
}
