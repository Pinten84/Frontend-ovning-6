import React from 'react';
import './PlayerControls.css';

const PlayerControls: React.FC = () => (
  <div className="player-controls">
    <button><span className="material-symbols-outlined">skip_previous</span></button>
    <button><span className="material-symbols-outlined">play_arrow</span></button>
    <button><span className="material-symbols-outlined">skip_next</span></button>
  </div>
);

export default PlayerControls;
