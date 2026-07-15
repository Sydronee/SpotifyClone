export const vanillaIndexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Spotify Web Music Player</title>
  <link rel="stylesheet" href="style.css">
  <!-- Google Fonts: Inter for premium typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>
  <div class="app-container" id="app">
    <!-- Left Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <i data-lucide="music" class="brand-icon"></i>
        <span>Spotify SPA</span>
      </div>

      <nav class="sidebar-nav">
        <a href="#" class="nav-item active">
          <i data-lucide="home"></i>
          <span>Home</span>
        </a>
        <a href="#" class="nav-item">
          <i data-lucide="search"></i>
          <span>Search</span>
        </a>
        <a href="#" class="nav-item">
          <i data-lucide="library"></i>
          <span>Your Library</span>
        </a>
      </nav>

      <div class="sidebar-playlists">
        <p class="playlist-section-title">PLAYLISTS</p>
        <div class="playlist-create">
          <i data-lucide="plus-square"></i>
          <span>Create Playlist</span>
        </div>
        <div class="playlist-liked">
          <i data-lucide="heart"></i>
          <span>Liked Songs</span>
        </div>
      </div>

      <div class="sidebar-divider"></div>

      <!-- Quick List of Tracks in Sidebar -->
      <div class="sidebar-track-list" id="sidebar-tracks">
        <!-- Will be dynamically populated with tracks -->
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="main-content">
      <!-- Top Navigation bar -->
      <header class="top-nav">
        <div class="history-buttons">
          <button class="nav-btn" disabled><i data-lucide="chevron-left"></i></button>
          <button class="nav-btn" disabled><i data-lucide="chevron-right"></i></button>
        </div>
        <div class="user-profile">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Profile" class="avatar">
          <span>Premium User</span>
        </div>
      </header>

      <!-- Dynamic Playlist Banner -->
      <section class="playlist-banner">
        <div class="banner-cover" id="banner-cover-img">
          <!-- Populated by JS -->
          <i data-lucide="music" class="banner-placeholder-icon"></i>
        </div>
        <div class="banner-info">
          <span class="banner-type">PLAYLIST</span>
          <h1 id="banner-title">Spotify Featured Mix</h1>
          <p class="banner-description" id="banner-description">Your ultimate ambient and groove compilation. Handcrafted for focusing and relaxing.</p>
          <div class="banner-meta">
            <span class="meta-author">Spotify SPA</span>
            <span class="meta-dot"></span>
            <span class="meta-songs-count" id="meta-songs-count">0 songs</span>
          </div>
        </div>
      </section>

      <!-- Playlist Action Bar -->
      <section class="action-bar">
        <button class="play-hero-btn" id="hero-play-btn">
          <i data-lucide="play" class="btn-icon-play"></i>
        </button>
        <button class="action-icon-btn active" id="favorite-btn"><i data-lucide="heart"></i></button>
        <button class="action-icon-btn"><i data-lucide="download"></i></button>
        <button class="action-icon-btn"><i data-lucide="more-horizontal"></i></button>
      </section>

      <!-- Track List Table -->
      <section class="track-list-container">
        <table class="track-table">
          <thead>
            <tr>
              <th class="col-num">#</th>
              <th class="col-title">Title</th>
              <th class="col-artist">Artist</th>
              <th class="col-duration"><i data-lucide="clock"></i></th>
            </tr>
          </thead>
          <tbody id="playlist-table-body">
            <!-- Will be dynamically populated with tracks -->
          </tbody>
        </table>
      </section>
    </main>

    <!-- Bottom Player Control Bar -->
    <footer class="player-bar">
      <!-- Left side: Current Track Info -->
      <div class="player-track-info">
        <div class="player-cover">
          <img src="" alt="" id="player-cover-img" class="hidden">
          <div class="player-cover-placeholder" id="player-cover-placeholder">
            <i data-lucide="music"></i>
          </div>
        </div>
        <div class="track-details">
          <div class="track-title" id="player-track-title">Not Playing</div>
          <div class="track-artist" id="player-track-artist">Select a song</div>
        </div>
        <button class="track-like-btn" id="track-like-toggle">
          <i data-lucide="heart"></i>
        </button>
      </div>

      <!-- Center side: Player Controls -->
      <div class="player-controls">
        <div class="control-buttons">
          <button class="control-btn" id="shuffle-btn" title="Shuffle"><i data-lucide="shuffle"></i></button>
          <button class="control-btn" id="prev-btn" title="Previous"><i data-lucide="skip-back"></i></button>
          <button class="play-pause-btn" id="play-pause-btn" title="Play"><i data-lucide="play"></i></button>
          <button class="control-btn" id="next-btn" title="Next"><i data-lucide="skip-forward"></i></button>
          <button class="control-btn" id="repeat-btn" title="Repeat"><i data-lucide="repeat"></i></button>
        </div>

        <div class="progress-container">
          <span class="time-display" id="current-time">0:00</span>
          <div class="seek-bar-wrapper">
            <input type="range" class="seek-bar" id="seek-bar" min="0" max="100" value="0">
            <div class="progress-fill" id="seek-progress-fill"></div>
          </div>
          <span class="time-display" id="total-duration">0:00</span>
        </div>
      </div>

      <!-- Right side: Volume and Utility Controls -->
      <div class="player-utilities">
        <button class="util-btn" id="lyrics-btn" title="Lyrics"><i data-lucide="mic-2"></i></button>
        <button class="util-btn" id="queue-btn" title="Queue"><i data-lucide="list-music"></i></button>
        <div class="volume-container">
          <button class="util-btn" id="volume-btn" title="Mute/Unmute"><i data-lucide="volume-2"></i></button>
          <div class="volume-bar-wrapper">
            <input type="range" class="volume-bar" id="volume-bar" min="0" max="100" value="80">
            <div class="progress-fill" id="volume-progress-fill" style="width: 80%;"></div>
          </div>
        </div>
      </div>
    </footer>
  </div>

  <!-- Audio Element -->
  <audio id="audio-player"></audio>

  <!-- Javascript File -->
  <script src="app.js"></script>
  <script>
    // Initialize Lucide Icons after DOM loads
    document.addEventListener("DOMContentLoaded", function() {
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });
  </script>
</body>
</html>`;

export const vanillaStyleCss = `/* 
  Spotify SPA Player Stylesheet
  Clean, high-fidelity dark mode matching the Spotify Web Client
*/

:root {
  --bg-black: #000000;
  --bg-dark: #121212;
  --bg-card: #181818;
  --bg-card-hover: #282828;
  --text-white: #ffffff;
  --text-gray: #b3b3b3;
  --spotify-green: #1db954;
  --spotify-green-hover: #1ed760;
  --border-color: #282828;
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --transition-speed: 0.2s;
  --player-height: 90px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: var(--bg-black);
  color: var(--text-white);
  font-family: var(--font-family);
  overflow: hidden;
  height: 100vh;
  width: 100vw;
}

/* App Layout Grid */
.app-container {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: calc(100vh - var(--player-height)) var(--player-height);
  grid-template-areas: 
    "sidebar main"
    "player player";
  height: 100vh;
  width: 100vw;
  background-color: var(--bg-black);
}

/* Sidebar Styling */
.sidebar {
  grid-area: sidebar;
  background-color: var(--bg-black);
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-white);
  margin-bottom: 24px;
}

.brand-icon {
  color: var(--spotify-green);
  width: 28px;
  height: 28px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 16px;
  color: var(--text-gray);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: color var(--transition-speed);
}

.nav-item:hover, .nav-item.active {
  color: var(--text-white);
}

.nav-item i {
  width: 22px;
  height: 22px;
}

.sidebar-playlists {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.playlist-section-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-gray);
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.playlist-create, .playlist-liked {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-gray);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: color var(--transition-speed);
}

.playlist-create:hover, .playlist-liked:hover {
  color: var(--text-white);
}

.playlist-create i, .playlist-liked i {
  width: 20px;
  height: 20px;
}

.sidebar-divider {
  height: 1px;
  background-color: var(--border-color);
  margin: 16px 0;
}

.sidebar-track-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  flex-grow: 1;
}

.sidebar-track-item {
  font-size: 13px;
  color: var(--text-gray);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 4px 0;
  transition: color var(--transition-speed);
}

.sidebar-track-item:hover, .sidebar-track-item.active {
  color: var(--text-white);
}

.sidebar-track-item.active {
  color: var(--spotify-green);
  font-weight: 500;
}

/* Main Content Area */
.main-content {
  grid-area: main;
  background: linear-gradient(to bottom, #2c2c2c, var(--bg-dark) 40%);
  overflow-y: auto;
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  margin-top: 8px;
  margin-right: 8px;
}

/* Top Navigation Header */
.top-nav {
  height: 64px;
  padding: 16px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(8px);
}

.history-buttons {
  display: flex;
  gap: 16px;
}

.nav-btn {
  background-color: rgba(0, 0, 0, 0.7);
  border: none;
  color: var(--text-gray);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: not-allowed;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(0, 0, 0, 0.7);
  padding: 4px 12px 4px 4px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
}

/* Playlist Banner */
.playlist-banner {
  display: flex;
  align-items: flex-end;
  gap: 24px;
  padding: 24px 32px;
  min-height: 240px;
  background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5));
}

.banner-cover {
  width: 192px;
  height: 192px;
  background-color: #282828;
  border-radius: 4px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.banner-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-placeholder-icon {
  width: 64px;
  height: 64px;
  color: var(--text-gray);
}

.banner-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.banner-type {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.banner-info h1 {
  font-size: 48px;
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1.1;
}

.banner-description {
  font-size: 14px;
  color: var(--text-gray);
  line-height: 1.4;
  max-width: 600px;
}

.banner-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
}

.meta-songs-count {
  color: var(--text-gray);
}

.meta-dot {
  width: 4px;
  height: 4px;
  background-color: var(--text-gray);
  border-radius: 50%;
}

/* Action Bar */
.action-bar {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 24px 32px;
}

.play-hero-btn {
  background-color: var(--spotify-green);
  border: none;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  transition: transform 0.1s ease, background-color var(--transition-speed);
}

.play-hero-btn:hover {
  transform: scale(1.06);
  background-color: var(--spotify-green-hover);
}

.play-hero-btn i {
  width: 24px;
  height: 24px;
  fill: var(--bg-black);
  color: var(--bg-black);
  margin-left: 2px;
}

.action-icon-btn {
  background: none;
  border: none;
  color: var(--text-gray);
  cursor: pointer;
  transition: color var(--transition-speed);
}

.action-icon-btn:hover, .action-icon-btn.active {
  color: var(--text-white);
}

.action-icon-btn.active i {
  fill: var(--spotify-green);
  color: var(--spotify-green);
}

.action-icon-btn i {
  width: 28px;
  height: 28px;
}

/* Track List Table */
.track-list-container {
  padding: 0 32px 40px 32px;
}

.track-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.track-table th, .track-table td {
  padding: 12px 16px;
  font-size: 14px;
  vertical-align: middle;
}

.track-table th {
  color: var(--text-gray);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-weight: 600;
}

.track-table tbody tr {
  border-radius: 4px;
  cursor: pointer;
  transition: background-color var(--transition-speed);
}

.track-table tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.track-table tbody tr.active {
  background-color: rgba(255, 255, 255, 0.05);
}

.track-table tbody tr.active td.col-title-main {
  color: var(--spotify-green);
}

.track-table tbody tr.active .col-num {
  color: var(--spotify-green);
}

.col-num {
  color: var(--text-gray);
  width: 48px;
  text-align: center;
}

.col-title {
  display: flex;
  align-items: center;
  gap: 16px;
}

.table-cover {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
}

.col-title-text {
  display: flex;
  flex-direction: column;
}

.col-title-main {
  font-weight: 500;
  color: var(--text-white);
}

.col-title-sub {
  font-size: 12px;
  color: var(--text-gray);
}

.col-artist {
  color: var(--text-gray);
}

.col-duration {
  color: var(--text-gray);
  width: 80px;
  text-align: right;
}

.col-duration i {
  width: 16px;
  height: 16px;
}

/* Floating Bottom Player Bar */
.player-bar {
  grid-area: player;
  background-color: var(--bg-card);
  border-top: 1px solid var(--border-color);
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
  height: var(--player-height);
}

/* Player: Left Side (Track Info) */
.player-track-info {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 30%;
  min-width: 180px;
}

.player-cover {
  width: 56px;
  height: 56px;
  border-radius: 4px;
  overflow: hidden;
  background-color: var(--bg-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.player-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player-cover img.hidden {
  display: none;
}

.player-cover-placeholder {
  color: var(--text-gray);
  display: flex;
  align-items: center;
  justify-content: center;
}

.player-cover-placeholder i {
  width: 24px;
  height: 24px;
}

.track-details {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.track-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-white);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-artist {
  font-size: 11px;
  color: var(--text-gray);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 2px;
}

.track-like-btn {
  background: none;
  border: none;
  color: var(--text-gray);
  cursor: pointer;
  transition: color var(--transition-speed);
}

.track-like-btn:hover {
  color: var(--text-white);
}

.track-like-btn.liked {
  color: var(--spotify-green);
}

.track-like-btn.liked i {
  fill: var(--spotify-green);
}

.track-like-btn i {
  width: 16px;
  height: 16px;
}

/* Player: Middle (Playback Controls) */
.player-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 40%;
  max-width: 722px;
}

.control-buttons {
  display: flex;
  align-items: center;
  gap: 20px;
}

.control-btn {
  background: none;
  border: none;
  color: var(--text-gray);
  cursor: pointer;
  transition: color var(--transition-speed);
  display: flex;
  align-items: center;
  justify-content: center;
}

.control-btn:hover {
  color: var(--text-white);
}

.control-btn.active {
  color: var(--spotify-green);
  position: relative;
}

.control-btn.active::after {
  content: "";
  position: absolute;
  bottom: -4px;
  width: 4px;
  height: 4px;
  background-color: var(--spotify-green);
  border-radius: 50%;
}

.control-btn i {
  width: 20px;
  height: 20px;
}

.play-pause-btn {
  background-color: var(--text-white);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.play-pause-btn:hover {
  transform: scale(1.06);
}

.play-pause-btn i {
  color: var(--bg-black);
  fill: var(--bg-black);
  width: 16px;
  height: 16px;
  margin-left: 1px;
}

.play-pause-btn.playing i {
  margin-left: 0;
}

/* Progress Slider */
.progress-container {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 8px;
}

.time-display {
  font-size: 11px;
  color: var(--text-gray);
  min-width: 35px;
  text-align: center;
}

.seek-bar-wrapper, .volume-bar-wrapper {
  flex-grow: 1;
  position: relative;
  display: flex;
  align-items: center;
  height: 4px;
  cursor: pointer;
}

.seek-bar, .volume-bar {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: #5e5e5e;
  outline: none;
  margin: 0;
  cursor: pointer;
  z-index: 2;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 4px;
  border-radius: 2px;
  background-color: var(--text-white);
  width: 0%;
  pointer-events: none;
  z-index: 1;
  transition: background-color var(--transition-speed);
}

.seek-bar-wrapper:hover .progress-fill, 
.volume-bar-wrapper:hover .progress-fill {
  background-color: var(--spotify-green);
}

.seek-bar::-webkit-slider-thumb, .volume-bar::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--text-white);
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.1s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.seek-bar-wrapper:hover .seek-bar::-webkit-slider-thumb,
.volume-bar-wrapper:hover .volume-bar::-webkit-slider-thumb {
  opacity: 1;
}

/* Player: Right Side */
.player-utilities {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 30%;
  justify-content: flex-end;
  min-width: 180px;
}

.util-btn {
  background: none;
  border: none;
  color: var(--text-gray);
  cursor: pointer;
  transition: color var(--transition-speed);
}

.util-btn:hover {
  color: var(--text-white);
}

.util-btn.active {
  color: var(--spotify-green);
}

.util-btn i {
  width: 20px;
  height: 20px;
}

.volume-container {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 120px;
}

.volume-bar-wrapper {
  width: 80px;
  flex-grow: 0;
}

/* Scrollbars */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #555;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #888;
}

/* Responsive Overrides */
@media (max-width: 850px) {
  .app-container {
    grid-template-columns: 80px 1fr;
  }
  .sidebar {
    padding: 16px 8px;
    align-items: center;
  }
  .sidebar-logo span, .nav-item span, .playlist-section-title, .playlist-create span, .playlist-liked span, .sidebar-track-list {
    display: none;
  }
  .sidebar-logo {
    margin-bottom: 32px;
  }
  .nav-item {
    justify-content: center;
  }
  .sidebar-divider {
    width: 80%;
  }
  .playlist-create, .playlist-liked {
    justify-content: center;
  }
}

@media (max-width: 650px) {
  .col-artist, .col-duration, .col-num {
    display: none;
  }
  .player-utilities {
    display: none;
  }
  .player-track-info, .player-controls {
    width: 50%;
  }
}`;

export const vanillaAppJs = `/**
 * Spotify-inspired Web Music Player - app.js
 * 
 * Handles state management, UI rendering, event listeners,
 * and audio controls using the native HTML5 Audio API.
 */

const state = {
  playlist: [],
  currentTrackIndex: 0,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false,
  isSingleRepeat: false,
  volume: 0.8,
  isMuted: false,
  likedTracks: new Set(),
};

const audio = document.getElementById('audio-player');
const playlistTableBody = document.getElementById('playlist-table-body');
const sidebarTrackList = document.getElementById('sidebar-tracks');

const playPauseBtn = document.getElementById('play-pause-btn');
const heroPlayBtn = document.getElementById('hero-play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');

const seekBar = document.getElementById('seek-bar');
const seekFill = document.getElementById('seek-progress-fill');
const currentTimeDisplay = document.getElementById('current-time');
const totalDurationDisplay = document.getElementById('total-duration');

const volumeBtn = document.getElementById('volume-btn');
const volumeBar = document.getElementById('volume-bar');
const volumeFill = document.getElementById('volume-progress-fill');

const playerCoverImg = document.getElementById('player-cover-img');
const playerCoverPlaceholder = document.getElementById('player-cover-placeholder');
const playerTrackTitle = document.getElementById('player-track-title');
const playerTrackArtist = document.getElementById('player-track-artist');
const trackLikeToggle = document.getElementById('track-like-toggle');

const bannerCoverImg = document.getElementById('banner-cover-img');
const bannerTitle = document.getElementById('banner-title');
const bannerDescription = document.getElementById('banner-description');
const metaSongsCount = document.getElementById('meta-songs-count');
const favoriteBtn = document.getElementById('favorite-btn');

async function init() {
  try {
    let response;
    try {
      response = await fetch('playlist.json');
      if (!response.ok) throw new Error('Not found at root');
    } catch (e) {
      response = await fetch('../playlist.json');
    }
    
    state.playlist = await response.json();
    
    if (state.playlist && state.playlist.length > 0) {
      renderPlaylistTable();
      renderSidebarList();
      loadTrack(0);
      updateBannerInfo();
    } else {
      showError('Playlist is empty.');
    }
  } catch (error) {
    console.error('Error fetching playlist:', error);
    showError('Could not load playlist.json. Please check if it exists.');
  }

  setupEventListeners();
}

function renderPlaylistTable() {
  playlistTableBody.innerHTML = '';
  
  state.playlist.forEach((track, index) => {
    const isCurrentlyPlaying = index === state.currentTrackIndex;
    const tr = document.createElement('tr');
    tr.id = \`track-row-\${index}\`;
    if (isCurrentlyPlaying) tr.classList.add('active');
    
    tr.innerHTML = \`
      <td class="col-num" data-track-index="\${index}">\${index + 1}</td>
      <td class="col-title" data-track-index="\${index}">
        <img src="\${track.cover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=100'}" alt="\${track.title}" class="table-cover">
        <div class="col-title-text">
          <span class="col-title-main">\${escapeHtml(track.title)}</span>
          <span class="col-title-sub">\${escapeHtml(track.artist)}</span>
        </div>
      </td>
      <td class="col-artist" data-track-index="\${index}">\${escapeHtml(track.artist)}</td>
      <td class="col-duration" data-track-index="\${index}">\${track.duration || '3:30'}</td>
    \`;
    
    tr.addEventListener('click', () => {
      playTrack(index);
    });
    
    playlistTableBody.appendChild(tr);
  });
}

function renderSidebarList() {
  sidebarTrackList.innerHTML = '';
  
  state.playlist.forEach((track, index) => {
    const div = document.createElement('div');
    div.classList.add('sidebar-track-item');
    if (index === state.currentTrackIndex) div.classList.add('active');
    div.textContent = \`\${track.title} - \${track.artist}\`;
    
    div.addEventListener('click', () => {
      playTrack(index);
    });
    
    sidebarTrackList.appendChild(div);
  });
}

function updateBannerInfo() {
  metaSongsCount.textContent = \`\${state.playlist.length} songs\`;
  
  const track = state.playlist[state.currentTrackIndex] || state.playlist[0];
  if (track && track.cover) {
    bannerCoverImg.innerHTML = \`<img src="\${track.cover}" alt="Banner Cover">\`;
  } else {
    bannerCoverImg.innerHTML = \`<i data-lucide="music" class="banner-placeholder-icon"></i>\`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function loadTrack(index) {
  if (index < 0 || index >= state.playlist.length) return;
  
  state.currentTrackIndex = index;
  const track = state.playlist[index];
  
  audio.src = track.url;
  audio.load();
  
  playerTrackTitle.textContent = track.title;
  playerTrackArtist.textContent = track.artist;
  
  if (track.cover) {
    playerCoverImg.src = track.cover;
    playerCoverImg.classList.remove('hidden');
    playerCoverPlaceholder.style.display = 'none';
  } else {
    playerCoverImg.src = '';
    playerCoverImg.classList.add('hidden');
    playerCoverPlaceholder.style.display = 'flex';
  }
  
  updateActiveRowHighlight();
  
  seekBar.value = 0;
  seekFill.style.width = '0%';
  currentTimeDisplay.textContent = '0:00';
  totalDurationDisplay.textContent = track.duration || '0:00';
  
  if (state.likedTracks.has(track.id || index.toString())) {
    trackLikeToggle.classList.add('liked');
    favoriteBtn.classList.add('active');
  } else {
    trackLikeToggle.classList.remove('liked');
    favoriteBtn.classList.remove('active');
  }
}

function playTrack(index) {
  loadTrack(index);
  play();
}

function play() {
  audio.play()
    .then(() => {
      state.isPlaying = true;
      updatePlayButtonUI();
    })
    .catch(error => {
      console.error('Playback failed:', error);
    });
}

function pause() {
  audio.pause();
  state.isPlaying = false;
  updatePlayButtonUI();
}

function togglePlayPause() {
  if (state.isPlaying) {
    pause();
  } else {
    play();
  }
}

function nextTrack() {
  if (state.playlist.length === 0) return;
  
  let nextIndex;
  if (state.isShuffle) {
    nextIndex = getRandomTrackIndex();
  } else {
    nextIndex = (state.currentTrackIndex + 1) % state.playlist.length;
  }
  
  playTrack(nextIndex);
}

function prevTrack() {
  if (state.playlist.length === 0) return;
  
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  
  let prevIndex;
  if (state.isShuffle) {
    prevIndex = getRandomTrackIndex();
  } else {
    prevIndex = state.currentTrackIndex - 1;
    if (prevIndex < 0) {
      prevIndex = state.playlist.length - 1;
    }
  }
  
  playTrack(prevIndex);
}

function getRandomTrackIndex() {
  if (state.playlist.length <= 1) return 0;
  let randomIndex = state.currentTrackIndex;
  while (randomIndex === state.currentTrackIndex) {
    randomIndex = Math.floor(Math.random() * state.playlist.length);
  }
  return randomIndex;
}

function updateActiveRowHighlight() {
  const rows = playlistTableBody.querySelectorAll('tr');
  rows.forEach(row => row.classList.remove('active'));
  
  const sidebarItems = sidebarTrackList.querySelectorAll('.sidebar-track-item');
  sidebarItems.forEach(item => item.classList.remove('active'));
  
  const activeRow = document.getElementById(\`track-row-\${state.currentTrackIndex}\`);
  if (activeRow) activeRow.classList.add('active');
  
  if (sidebarItems[state.currentTrackIndex]) {
    sidebarItems[state.currentTrackIndex].classList.add('active');
  }
}

function updatePlayButtonUI() {
  if (state.isPlaying) {
    playPauseBtn.innerHTML = '<i data-lucide="pause"></i>';
    playPauseBtn.classList.add('playing');
    heroPlayBtn.innerHTML = '<i data-lucide="pause"></i>';
  } else {
    playPauseBtn.innerHTML = '<i data-lucide="play"></i>';
    playPauseBtn.classList.remove('playing');
    heroPlayBtn.innerHTML = '<i data-lucide="play"></i>';
  }
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return \`\${mins}:\${secs < 10 ? '0' : ''}\${secs}\`;
}

function setupEventListeners() {
  playPauseBtn.addEventListener('click', togglePlayPause);
  heroPlayBtn.addEventListener('click', togglePlayPause);
  
  prevBtn.addEventListener('click', prevTrack);
  nextBtn.addEventListener('click', nextTrack);
  
  shuffleBtn.addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    shuffleBtn.classList.toggle('active', state.isShuffle);
  });
  
  repeatBtn.addEventListener('click', () => {
    if (!state.isRepeat && !state.isSingleRepeat) {
      state.isRepeat = true;
      state.isSingleRepeat = false;
      repeatBtn.classList.add('active');
      repeatBtn.title = "Repeat One";
    } else if (state.isRepeat && !state.isSingleRepeat) {
      state.isRepeat = false;
      state.isSingleRepeat = true;
      repeatBtn.classList.add('active');
      repeatBtn.innerHTML = '<i data-lucide="repeat-1"></i>';
      repeatBtn.title = "Repeat Off";
    } else {
      state.isRepeat = false;
      state.isSingleRepeat = false;
      repeatBtn.classList.remove('active');
      repeatBtn.innerHTML = '<i data-lucide="repeat"></i>';
      repeatBtn.title = "Repeat Playlist";
    }
    
    if (typeof lucide !== 'undefined') lucide.createIcons();
  });
  
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const percentage = (audio.currentTime / audio.duration) * 100;
      seekBar.value = percentage;
      seekFill.style.width = \`\${percentage}%\`;
      currentTimeDisplay.textContent = formatTime(audio.currentTime);
    }
  });
  
  audio.addEventListener('loadedmetadata', () => {
    totalDurationDisplay.textContent = formatTime(audio.duration);
  });
  
  audio.addEventListener('ended', () => {
    if (state.isSingleRepeat) {
      audio.currentTime = 0;
      play();
    } else if (state.isRepeat || state.currentTrackIndex < state.playlist.length - 1 || state.isShuffle) {
      nextTrack();
    } else {
      pause();
    }
  });
  
  seekBar.addEventListener('input', (e) => {
    const seekPercentage = e.target.value;
    seekFill.style.width = \`\${seekPercentage}%\`;
    if (audio.duration) {
      const newTime = (seekPercentage / 100) * audio.duration;
      currentTimeDisplay.textContent = formatTime(newTime);
    }
  });
  
  seekBar.addEventListener('change', (e) => {
    if (audio.duration) {
      audio.currentTime = (e.target.value / 100) * audio.duration;
    }
  });
  
  volumeBar.addEventListener('input', (e) => {
    const vol = e.target.value / 100;
    state.volume = vol;
    audio.volume = vol;
    volumeFill.style.width = \`\${e.target.value}%\`;
    state.isMuted = vol === 0;
    updateVolumeIconUI();
  });
  
  volumeBtn.addEventListener('click', () => {
    state.isMuted = !state.isMuted;
    if (state.isMuted) {
      audio.volume = 0;
      volumeBar.value = 0;
      volumeFill.style.width = '0%';
    } else {
      audio.volume = state.volume;
      volumeBar.value = state.volume * 100;
      volumeFill.style.width = \`\${state.volume * 100}%\`;
    }
    updateVolumeIconUI();
  });
  
  const toggleLike = () => {
    const track = state.playlist[state.currentTrackIndex];
    if (!track) return;
    
    const trackId = track.id || state.currentTrackIndex.toString();
    if (state.likedTracks.has(trackId)) {
      state.likedTracks.delete(trackId);
      trackLikeToggle.classList.remove('liked');
      favoriteBtn.classList.remove('active');
    } else {
      state.likedTracks.add(trackId);
      trackLikeToggle.classList.add('liked');
      favoriteBtn.classList.add('active');
    }
  };
  
  trackLikeToggle.addEventListener('click', toggleLike);
  favoriteBtn.addEventListener('click', toggleLike);
}

function updateVolumeIconUI() {
  if (state.isMuted || audio.volume === 0) {
    volumeBtn.innerHTML = '<i data-lucide="volume-x"></i>';
  } else if (audio.volume < 0.4) {
    volumeBtn.innerHTML = '<i data-lucide="volume"></i>';
  } else if (audio.volume < 0.7) {
    volumeBtn.innerHTML = '<i data-lucide="volume-1"></i>';
  } else {
    volumeBtn.innerHTML = '<i data-lucide="volume-2"></i>';
  }
  
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function showError(message) {
  bannerTitle.textContent = "Error Loading Library";
  bannerDescription.textContent = message;
  bannerDescription.style.color = "#ff4444";
  console.error(message);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

init();`;

export const playlistJsonSource = `[
  {
    "id": "1",
    "title": "Summer Breeze",
    "artist": "SoundHelix",
    "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    "cover": "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop",
    "duration": "6:12"
  },
  {
    "id": "2",
    "title": "Midnight Groove",
    "artist": "SoundHelix",
    "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    "cover": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=300&auto=format&fit=crop",
    "duration": "7:05"
  },
  {
    "id": "3",
    "title": "Urban Chillout",
    "artist": "SoundHelix",
    "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    "cover": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop",
    "duration": "5:44"
  },
  {
    "id": "4",
    "title": "Retro Waves",
    "artist": "SoundHelix",
    "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    "cover": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop",
    "duration": "5:02"
  },
  {
    "id": "5",
    "title": "Lofi Sunset",
    "artist": "SoundHelix",
    "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    "cover": "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop",
    "duration": "5:38"
  }
]`;

export const generatePlaylistPy = `#!/usr/bin/env python3
import os
import json
import urllib.parse

# Supported audio extensions
AUDIO_EXTENSIONS = ('.mp3', '.wav', '.m4a', '.ogg', '.flac', '.aac')

def format_duration(seconds):
    if not seconds or seconds <= 0:
        return "3:30"
    mins = int(seconds // 60)
    secs = int(seconds % 60)
    return f"{mins}:{secs:02d}"

def get_track_info(filepath, filename):
    # Default title and artist based on filename
    name_without_ext = os.path.splitext(filename)[0]
    
    # Try to parse artist and title if separated by hyphen (e.g., "Artist - Title.mp3")
    if " - " in name_without_ext:
        parts = name_without_ext.split(" - ", 1)
        artist = parts[0].strip()
        title = parts[1].strip()
    else:
        artist = "Unknown Artist"
        title = name_without_ext.strip()

    duration_str = "3:30"
    cover_url = ""

    # Optional high-fidelity metadata parsing if mutagen is installed
    try:
        from mutagen import File
        audio_file = File(filepath)
        if audio_file is not None:
            # Extract duration
            if hasattr(audio_file, 'info') and hasattr(audio_file.info, 'length'):
                duration_str = format_duration(audio_file.info.length)
            
            # Extract tags (ID3 / MP4 / FLAC)
            tags = audio_file.tags
            if tags:
                # MP3 / ID3 tags
                if 'TIT2' in tags:
                    title = str(tags['TIT2'])
                if 'TPE1' in tags:
                    artist = str(tags['TPE1'])
                
                # FLAC/OGG/M4A tags
                if not 'TIT2' in tags:
                    if 'title' in tags:
                        title = str(tags['title'][0]) if isinstance(tags['title'], list) else str(tags['title'])
                    if 'artist' in tags:
                        artist = str(tags['artist'][0]) if isinstance(tags['artist'], list) else str(tags['artist'])
                    
                # Extract embedded album art if mutagen is used and save it
                has_cover = False
                picture_data = None
                mime_type = "image/jpeg"

                # Check ID3 APIC frame (MP3)
                for key in tags.keys():
                    if key.startswith('APIC'):
                        picture_data = tags[key].data
                        mime_type = tags[key].mime
                        has_cover = True
                        break
                
                # Check FLAC pictures
                if not has_cover and hasattr(audio_file, 'pictures') and audio_file.pictures:
                    picture_data = audio_file.pictures[0].data
                    mime_type = audio_file.pictures[0].mime
                    has_cover = True
                
                # Check M4A cover (covr)
                if not has_cover and 'covr' in tags:
                    picture_data = tags['covr'][0]
                    mime_type = "image/jpeg"  # Fallback guess
                    has_cover = True

                if has_cover and picture_data:
                    # Ensure covers folder exists
                    os.makedirs('covers', exist_ok=True)
                    ext = ".jpg" if "png" not in mime_type.lower() else ".png"
                    safe_title = "".join(c for c in title if c.isalnum() or c in (' ', '_', '-')).rstrip()
                    cover_filename = f"covers/{safe_title}{ext}"
                    with open(cover_filename, "wb") as f:
                        f.write(picture_data)
                    cover_url = cover_filename
                    print(f" -> Extracted cover art for '{title}' saved to '{cover_filename}'")

    except ImportError:
        pass  # Mutagen is optional, will fallback to filename-based parsed metadata
    except Exception as e:
        print(f" [Warning] Failed to read audio tags for '{filename}': {e}")

    # Default Unsplash placeholders based on track if no cover extracted
    if not cover_url:
        # Give different covers for visual variety
        placeholder_ids = [
            "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300",
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=300",
            "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300",
            "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300"
        ]
        import hashlib
        hash_idx = int(hashlib.md5(title.encode()).hexdigest(), 16) % len(placeholder_ids)
        cover_url = placeholder_ids[hash_idx]

    return {
        "title": title,
        "artist": artist,
        "duration": duration_str,
        "cover": cover_url
    }

def main():
    print("=" * 60)
    print("          SPOTIFY SPA PLAYLIST AUTO-GENERATOR          ")
    print("=" * 60)
    
    songs_dir = 'songs'
    if not os.path.exists(songs_dir):
        print(f"Creating '{songs_dir}/' folder since it doesn't exist.")
        print(" -> Place your MP3/audio files inside this folder!")
        os.makedirs(songs_dir, exist_ok=True)
        # Create a helper warning
        with open(os.path.join(songs_dir, "PLACE_YOUR_MP3_FILES_HERE.txt"), "w") as f:
            f.write("Drop any of your favorite .mp3, .wav, or .m4a files here, then run generate_playlist.py!")
    
    # Check if mutagen is installed, notify user
    try:
        import mutagen
        print("[Status] 'mutagen' library detected! Exact track duration and album artwork will be extracted.")
    except ImportError:
        print("[Tip] To extract precise song durations and embedded album cover arts, install mutagen:")
        print("      pip install mutagen")
        print("      (Running with standard filename-based fallback parsing for now)\\n")

    tracks = []
    song_id = 1
    
    # Walk songs directory
    for root, dirs, files in os.walk(songs_dir):
        # Sort files to keep order consistent
        for file in sorted(files):
            if file.lower().endswith(AUDIO_EXTENSIONS):
                filepath = os.path.join(root, file)
                # URL encode the filepath for browser compatibility (spaces -> %20, etc)
                # Ensure slashes are preserved
                encoded_url = f"songs/{urllib.parse.quote(file)}"
                
                print(f"Processing: {file} ...")
                info = get_track_info(filepath, file)
                
                tracks.append({
                    "id": str(song_id),
                    "title": info["title"],
                    "artist": info["artist"],
                    "url": encoded_url,
                    "cover": info["cover"],
                    "duration": info["duration"]
                })
                song_id += 1

    # Write output to playlist.json
    output_file = 'playlist.json'
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(tracks, f, indent=2, ensure_ascii=False)
        
    print("-" * 60)
    print(f"Success! {len(tracks)} songs added to '{output_file}'.")
    if len(tracks) > 0:
        print("Your web player is ready! Open your index.html in any browser or host on Vercel.")
    else:
        print("No songs found. Drag some .mp3 files into the 'songs/' folder and re-run this script!")
    print("=" * 60)

if __name__ == '__main__':
    main()`;
