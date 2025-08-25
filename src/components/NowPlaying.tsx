import React from 'react';
import './NowPlaying.css';



interface NowPlayingProps {
  title: string;
  artist: string;
  image: string;
  duration: number;
  liked: boolean;
  onToggleLike: () => void;
}

function formatTime(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const NowPlaying: React.FC<NowPlayingProps> = ({ title, artist, image, duration, liked, onToggleLike }) => (
  <section className="now-playing">
    <img src={image} alt={title} className="now-playing-image" />
    <div className="now-playing-title">{title}</div>
    <div className="now-playing-artist">{artist}</div>
    <div className="now-playing-icons">
      <span className="material-symbols-outlined">add_circle</span>
      <span
        className={`material-symbols-outlined${liked ? ' liked' : ''}`}
        style={{ color: liked ? '#ff9800' : undefined, cursor: 'pointer' }}
        onClick={onToggleLike}
        title={liked ? 'Unlike' : 'Like'}
      >
        favorite
      </span>
    </div>
    <div className="now-playing-progress">
      <span className="now-playing-time">0:40</span>
      <div className="now-playing-bar">
        <div className="now-playing-bar-inner" style={{ width: '20%' }}></div>
      </div>
      <span className="now-playing-time">{formatTime(duration)}</span>
    </div>
  </section>
);



export default NowPlaying;
