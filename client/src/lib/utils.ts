import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Unified logout helper used across app modes
export async function logoutAndRedirect(targetPath: string = "/"): Promise<void> {
  try {
    // Best-effort API call (non-blocking on error)
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
  } catch {
    // ignore
  }

  // Clear any stored identities for all modes
  try { localStorage.removeItem("user"); } catch {}
  try { localStorage.removeItem("industryUser"); } catch {}
  try { sessionStorage.clear(); } catch {}

  // Navigate to target
  window.location.href = targetPath;
}
