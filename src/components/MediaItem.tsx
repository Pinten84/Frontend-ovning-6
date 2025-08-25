import React from 'react';
import './MediaItem.css';

export interface MediaItemProps {
  title: string;
  artist: string;
  image: string;
}

const MediaItem: React.FC<MediaItemProps> = ({ title, artist, image }) => (
  <div className="media-item">
    <img src={image} alt={title} className="media-image" />
    <div className="media-info">
      <h3>{title}</h3>
      <p>{artist}</p>
    </div>
  </div>
);

export default MediaItem;
