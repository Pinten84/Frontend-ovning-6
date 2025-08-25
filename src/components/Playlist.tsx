import React from 'react';
import PlaylistItem, { PlaylistItemProps } from './PlaylistItem';
import './Playlist.css';

interface PlaylistProps {
  items: PlaylistItemProps[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ items, currentIndex, onSelect }) => (
  <aside className="playlist">
    <h2>Playlist - Moody</h2>
    <div className="playlist-list">
      {items.map((item, idx) => (
        <PlaylistItem key={idx} {...item} selected={idx === currentIndex} onClick={() => onSelect(idx)} />
      ))}
    </div>
  </aside>
);

export default Playlist;
