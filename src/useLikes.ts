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
 * 记录访客喜欢过的作品，并将其持久化到 localStorage，
 * 以便刷新页面后依然保留选择。
 */
export function useLikes() {
  const [likes, setLikes] = useState<Record<string, boolean>>(readInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(likes));
    } catch {
      // 忽略写入失败（例如隐私模式）；界面在当前会话中仍可正常使用。
    }
  }, [likes]);

  const toggle = useCallback((id: string) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const likedCount = Object.values(likes).filter(Boolean).length;

  return { likes, toggle, likedCount };
}
