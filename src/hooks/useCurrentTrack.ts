import { useState } from 'react';
import { MediaItem } from '../types/MediaItem';

export function useCurrentTrack(items: MediaItem[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = items[currentIndex];
  return {
    currentIndex,
    setCurrentIndex,
    current,
  };
}
