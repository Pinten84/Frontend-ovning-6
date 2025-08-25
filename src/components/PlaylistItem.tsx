import React from 'react';
import './PlaylistItem.css';

export interface PlaylistItemProps {
  title: string;
  artist: string;
  image: string;
  selected?: boolean;
  onClick?: () => void;
}

const PlaylistItem: React.FC<PlaylistItemProps> = ({ title, artist, image, selected, onClick }) => (
  <div className={`playlist-item${selected ? ' selected' : ''}`} onClick={onClick}>
    <img src={image} alt={title} className="playlist-thumb" />
    <div className="playlist-info">
      <div className="playlist-title">{title}</div>
      <div className="playlist-artist">{artist}</div>
    </div>
    {selected && <span className="material-symbols-outlined playlist-selected">radio_button_checked</span>}
  </div>
);

export default PlaylistItem;
