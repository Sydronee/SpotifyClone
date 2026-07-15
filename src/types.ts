export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover?: string;
  duration?: string;
}

export interface PlaybackState {
  currentTrackIndex: number;
  isPlaying: boolean;
  isShuffle: boolean;
  isRepeat: 'none' | 'playlist' | 'track';
  volume: number;
  isMuted: boolean;
  currentTime: number;
  duration: number;
}

export type ViewMode = 'player' | 'code-viewer';
export type ActiveTab = 'index.html' | 'style.css' | 'app.js' | 'playlist.json' | 'generate_playlist.py';
