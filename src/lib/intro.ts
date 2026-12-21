const STORAGE_KEY = 'jaginnov:intro-seen';

function readSeen(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return true;
  }
}

let introDone = readSeen();
const listeners = new Set<() => void>();

export const shouldShowPreloader = !introDone;

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Stockage indisponible (navigation privée stricte) : le préchargeur s'affichera à chaque visite.
  }
}

export function completeIntro(): void {
  if (introDone) return;
  introDone = true;
  listeners.forEach((listener) => listener());
}

export function subscribeIntro(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isIntroDone(): boolean {
  return introDone;
}
