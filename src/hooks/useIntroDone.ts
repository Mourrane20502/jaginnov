import { useSyncExternalStore } from 'react';
import { isIntroDone, subscribeIntro } from '@/lib/intro';

export function useIntroDone(): boolean {
  return useSyncExternalStore(subscribeIntro, isIntroDone, () => true);
}
