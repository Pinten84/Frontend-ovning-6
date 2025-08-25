import React from 'react';
import MediaItem, { MediaItemProps } from './MediaItem';
import './MediaList.css';

interface MediaListProps {
  items: MediaItemProps[];
}

const MediaList: React.FC<MediaListProps> = ({ items }) => (
  <div className="media-list">
    {items.map((item, idx) => (
      <MediaItem key={idx} {...item} />
    ))}
  </div>
);

export default MediaList;
