import { MediaItem } from '../types/MediaItem';

export interface MediaItemWithDuration extends MediaItem {
  duration: number; // sekunder
}

export const mediaItems: MediaItemWithDuration[] = [
  {
    title: 'A Rocket to the moon',
    artist: 'Like we used to',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=facearea&w=300&h=300',
    duration: 222,
  },
  {
    title: 'John Legend',
    artist: 'Save the room',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=300&h=300',
    duration: 198,
  },
  {
    title: 'John Legend',
    artist: "We just don't care",
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=300&h=300',
    duration: 210,
  },
  {
    title: 'A Rocket to the moon',
    artist: 'Dakota',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=300&h=300',
    duration: 185,
  },
  {
    title: 'Zedd & Aloe Blacc',
    artist: 'Candyman',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=300&h=300',
    duration: 201,
  },
  {
    title: "Rag'n'Bone Man",
    artist: 'Human',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=300&h=300',
    duration: 234,
  },
  {
    title: 'Imagine Dragons',
    artist: 'Shots (Broiler Remix)',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=300&h=300',
    duration: 192,
  },
];
