

import React, { useState } from 'react';
import { mediaItems } from './data/mediaItems';
import { useCurrentTrack } from './hooks/useCurrentTrack';

import './App.css';
import Header from './components/Header';

import Playlist from './components/Playlist';
import NowPlaying from './components/NowPlaying';
import PlayerControls from './components/PlayerControls';






function App() {
  const { currentIndex, setCurrentIndex, current } = useCurrentTrack(mediaItems);
  const [likedTracks, setLikedTracks] = useState<{ [key: number]: boolean }>({});

  const handleToggleLike = () => {
    setLikedTracks((prev: { [key: number]: boolean }) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  return (
    <div className="App">
      <Header />
      <div className="main-layout">
        <Playlist
          items={mediaItems}
          currentIndex={currentIndex}
          onSelect={setCurrentIndex}
        />
        <div className="main-content">
          <NowPlaying
            title={current.title}
            artist={current.artist}
            image={current.image}
            duration={current.duration}
            liked={!!likedTracks[currentIndex]}
            onToggleLike={handleToggleLike}
          />
          <PlayerControls />
        </div>
      </div>
    </div>
  );
}

export default App;
