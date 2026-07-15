/**
 * Spotify-inspired Web Music Player - app.js
 * 
 * Handles state management, UI rendering, event listeners,
 * and audio controls using the native HTML5 Audio API.
 */

// State Object
const state = {
  playlist: [],
  currentTrackIndex: 0,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false, // false = repeat off, true = repeat current playlist
  isSingleRepeat: false, // repeats the active song on end
  volume: 0.8,
  isMuted: false,
  likedTracks: new Set(), // Store track IDs
};

// DOM Elements
const audio = document.getElementById('audio-player');
const playlistTableBody = document.getElementById('playlist-table-body');
const sidebarTrackList = document.getElementById('sidebar-tracks');

// Player Controls
const playPauseBtn = document.getElementById('play-pause-btn');
const heroPlayBtn = document.getElementById('hero-play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');

// Sliders and Displays
const seekBar = document.getElementById('seek-bar');
const seekFill = document.getElementById('seek-progress-fill');
const currentTimeDisplay = document.getElementById('current-time');
const totalDurationDisplay = document.getElementById('total-duration');

const volumeBtn = document.getElementById('volume-btn');
const volumeBar = document.getElementById('volume-bar');
const volumeFill = document.getElementById('volume-progress-fill');

// Info Panels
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

// Initialize Player
async function init() {
  try {
    // Fetch track data from playlist.json
    // We try to fetch from the local path or look up one level if hosted nested
    let response;
    try {
      response = await fetch('playlist.json');
      if (!response.ok) throw new Error('Not found at root');
    } catch (e) {
      // Fallback in case of nested structure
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

  // Setup Event Listeners
  setupEventListeners();
}

// Render Tracklist Table
function renderPlaylistTable() {
  playlistTableBody.innerHTML = '';
  
  state.playlist.forEach((track, index) => {
    const isCurrentlyPlaying = index === state.currentTrackIndex;
    const tr = document.createElement('tr');
    tr.id = `track-row-${index}`;
    if (isCurrentlyPlaying) tr.classList.add('active');
    
    tr.innerHTML = `
      <td class="col-num" data-track-index="${index}">${index + 1}</td>
      <td class="col-title" data-track-index="${index}">
        <img src="${track.cover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=100'}" alt="${track.title}" class="table-cover">
        <div class="col-title-text">
          <span class="col-title-main">${escapeHtml(track.title)}</span>
          <span class="col-title-sub">${escapeHtml(track.artist)}</span>
        </div>
      </td>
      <td class="col-artist" data-track-index="${index}">${escapeHtml(track.artist)}</td>
      <td class="col-duration" data-track-index="${index}">${track.duration || '3:30'}</td>
    `;
    
    // Play on click
    tr.addEventListener('click', () => {
      playTrack(index);
    });
    
    playlistTableBody.appendChild(tr);
  });
}

// Render Sidebar Tracks
function renderSidebarList() {
  sidebarTrackList.innerHTML = '';
  
  state.playlist.forEach((track, index) => {
    const div = document.createElement('div');
    div.classList.add('sidebar-track-item');
    if (index === state.currentTrackIndex) div.classList.add('active');
    div.textContent = `${track.title} - ${track.artist}`;
    
    div.addEventListener('click', () => {
      playTrack(index);
    });
    
    sidebarTrackList.appendChild(div);
  });
}

// Update Playlist Banner Information
function updateBannerInfo() {
  metaSongsCount.textContent = `${state.playlist.length} songs`;
  
  // Set the banner image to the current track cover or first track cover
  const track = state.playlist[state.currentTrackIndex] || state.playlist[0];
  if (track && track.cover) {
    bannerCoverImg.innerHTML = `<img src="${track.cover}" alt="Banner Cover">`;
  } else {
    bannerCoverImg.innerHTML = `<i data-lucide="music" class="banner-placeholder-icon"></i>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

// Load a track (prepare it without auto-playing)
function loadTrack(index) {
  if (index < 0 || index >= state.playlist.length) return;
  
  state.currentTrackIndex = index;
  const track = state.playlist[index];
  
  audio.src = track.url;
  audio.load();
  
  // Update Player UI Info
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
  
  // Update Active Highlights
  updateActiveRowHighlight();
  
  // Reset Seekbar
  seekBar.value = 0;
  seekFill.style.width = '0%';
  currentTimeDisplay.textContent = '0:00';
  totalDurationDisplay.textContent = track.duration || '0:00';
  
  // Update Like status
  if (state.likedTracks.has(track.id || index.toString())) {
    trackLikeToggle.classList.add('liked');
    favoriteBtn.classList.add('active');
  } else {
    trackLikeToggle.classList.remove('liked');
    favoriteBtn.classList.remove('active');
  }
}

// Play a specific track index
function playTrack(index) {
  loadTrack(index);
  play();
}

// Play control
function play() {
  audio.play()
    .then(() => {
      state.isPlaying = true;
      updatePlayButtonUI();
    })
    .catch(error => {
      console.error('Playback failed:', error);
      // Fallback user interaction hint if autoplay blocked
    });
}

// Pause control
function pause() {
  audio.pause();
  state.isPlaying = false;
  updatePlayButtonUI();
}

// Toggle Play/Pause
function togglePlayPause() {
  if (state.isPlaying) {
    pause();
  } else {
    play();
  }
}

// Play next track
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

// Play previous track
function prevTrack() {
  if (state.playlist.length === 0) return;
  
  // If track has been playing for more than 3 seconds, restart it instead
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

// Get random track index that is not the current index (unless single track)
function getRandomTrackIndex() {
  if (state.playlist.length <= 1) return 0;
  let randomIndex = state.currentTrackIndex;
  while (randomIndex === state.currentTrackIndex) {
    randomIndex = Math.floor(Math.random() * state.playlist.length);
  }
  return randomIndex;
}

// Highlight the currently playing track in the table and sidebar
function updateActiveRowHighlight() {
  // Clear previous highlights
  const rows = playlistTableBody.querySelectorAll('tr');
  rows.forEach(row => row.classList.remove('active'));
  
  const sidebarItems = sidebarTrackList.querySelectorAll('.sidebar-track-item');
  sidebarItems.forEach(item => item.classList.remove('active'));
  
  // Set current highlights
  const activeRow = document.getElementById(`track-row-${state.currentTrackIndex}`);
  if (activeRow) activeRow.classList.add('active');
  
  if (sidebarItems[state.currentTrackIndex]) {
    sidebarItems[state.currentTrackIndex].classList.add('active');
  }
}

// Update Play/Pause Button Visuals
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
  
  // Re-run lucide icons to display the updated icon
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Helper to format time (seconds -> mm:ss)
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Setup Event Listeners
function setupEventListeners() {
  // Play Pause Toggle
  playPauseBtn.addEventListener('click', togglePlayPause);
  heroPlayBtn.addEventListener('click', togglePlayPause);
  
  // Back & Next
  prevBtn.addEventListener('click', prevTrack);
  nextBtn.addEventListener('click', nextTrack);
  
  // Shuffle Mode Toggle
  shuffleBtn.addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    shuffleBtn.classList.toggle('active', state.isShuffle);
  });
  
  // Repeat Mode Toggle (Cycle: Repeat Off -> Repeat Playlist -> Repeat One)
  repeatBtn.addEventListener('click', () => {
    if (!state.isRepeat && !state.isSingleRepeat) {
      // Switch to Repeat Playlist
      state.isRepeat = true;
      state.isSingleRepeat = false;
      repeatBtn.classList.add('active');
      repeatBtn.title = "Repeat One";
    } else if (state.isRepeat && !state.isSingleRepeat) {
      // Switch to Repeat One
      state.isRepeat = false;
      state.isSingleRepeat = true;
      repeatBtn.classList.add('active');
      repeatBtn.innerHTML = '<i data-lucide="repeat-1"></i>';
      repeatBtn.title = "Repeat Off";
    } else {
      // Switch to Repeat Off
      state.isRepeat = false;
      state.isSingleRepeat = false;
      repeatBtn.classList.remove('active');
      repeatBtn.innerHTML = '<i data-lucide="repeat"></i>';
      repeatBtn.title = "Repeat Playlist";
    }
    
    if (typeof lucide !== 'undefined') lucide.createIcons();
  });
  
  // Audio Playback Events
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const percentage = (audio.currentTime / audio.duration) * 100;
      seekBar.value = percentage;
      seekFill.style.width = `${percentage}%`;
      currentTimeDisplay.textContent = formatTime(audio.currentTime);
    }
  });
  
  audio.addEventListener('loadedmetadata', () => {
    totalDurationDisplay.textContent = formatTime(audio.duration);
  });
  
  audio.addEventListener('ended', () => {
    if (state.isSingleRepeat) {
      // Play same song again
      audio.currentTime = 0;
      play();
    } else if (state.isRepeat || state.currentTrackIndex < state.playlist.length - 1 || state.isShuffle) {
      // Auto-play next song
      nextTrack();
    } else {
      // Stop playing at the end of playlist
      pause();
    }
  });
  
  // Seeking slider input
  seekBar.addEventListener('input', (e) => {
    const seekPercentage = e.target.value;
    seekFill.style.width = `${seekPercentage}%`;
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
  
  // Volume slider control
  volumeBar.addEventListener('input', (e) => {
    const vol = e.target.value / 100;
    state.volume = vol;
    audio.volume = vol;
    volumeFill.style.width = `${e.target.value}%`;
    state.isMuted = vol === 0;
    updateVolumeIconUI();
  });
  
  // Volume mute button toggle
  volumeBtn.addEventListener('click', () => {
    state.isMuted = !state.isMuted;
    if (state.isMuted) {
      audio.volume = 0;
      volumeBar.value = 0;
      volumeFill.style.width = '0%';
    } else {
      audio.volume = state.volume;
      volumeBar.value = state.volume * 100;
      volumeFill.style.width = `${state.volume * 100}%`;
    }
    updateVolumeIconUI();
  });
  
  // Like toggles (updates local state dynamically)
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

// Update Volume button graphic depending on level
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

// Utility to display errors nicely
function showError(message) {
  bannerTitle.textContent = "Error Loading Library";
  bannerDescription.textContent = message;
  bannerDescription.style.color = "#ff4444";
  console.error(message);
}

// Escape HTML utility to avoid XSS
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

// Run Initialization
init();
