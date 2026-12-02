import { useEffect, useState } from "react";
import type { PlatformId } from "../data/platforms";

export type DesktopOs = Extract<PlatformId, "windows" | "macos" | "linux" | "android" | "ios">;

export function detectOs(): DesktopOs | null {
  const userAgent = navigator.userAgent;
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/win/i.test(userAgent)) return "windows";
  if (/mac/i.test(userAgent)) return "macos";
  if (/linux|x11/i.test(userAgent)) return "linux";
  return null;
}

export function useDetectedOs(): DesktopOs | null {
  const [os, setOs] = useState<DesktopOs | null>(null);

  useEffect(() => {
    setOs(detectOs());
  }, []);

  return os;
}
