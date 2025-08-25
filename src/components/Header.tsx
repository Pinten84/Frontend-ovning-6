import React from 'react';
import './Header.css';

const Header: React.FC = () => (
  <header className="header">
    <div className="header-content">
      <span className="material-symbols-outlined header-menu">menu</span>
      <span className="material-symbols-outlined logo">music_note</span>
      <h1>Playlist - Moody</h1>
      <span className="material-symbols-outlined header-more">more_vert</span>
    </div>
  </header>
);

export default Header;
