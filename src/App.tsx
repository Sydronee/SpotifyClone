import { useState, useEffect, useRef } from 'react';
import { Track, PlaybackState, ViewMode } from './types';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlayerBar from './components/PlayerBar';
import CodeViewer from './components/CodeViewer';

export default function App() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<'none' | 'playlist' | 'track'>('none');
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  
  const [likedTrackIds, setLikedTrackIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>('player');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load playlist and liked songs from LocalStorage on mount
  useEffect(() => {
    // Load tracks
    fetch('/playlist.json')
      .then((res) => {
        if (!res.ok) throw new Error('Playlist file error');
        return res.json();
      })
      .then((data: Track[]) => {
        setTracks(data);
      })
      .catch((err) => {
        console.error('Failed to fetch playlist.json:', err);
      });

    // Load liked tracks
    const storedLiked = localStorage.getItem('spotify_liked_tracks');
    if (storedLiked) {
      try {
        setLikedTrackIds(new Set(JSON.parse(storedLiked)));
      } catch (e) {
        console.error('Error parsing liked tracks:', e);
      }
    }
  }, []);

  // Sync isPlaying state with Audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn('Playback blocked by browser policy:', err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Handle active song index changes - if playing, trigger playback on load
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn('Playback blocked on track change:', err);
      });
    }
  }, [currentTrackIndex]);

  // Sync volume state with Audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Audio player events
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleDurationChange = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleEnded = () => {
    if (isRepeat === 'track') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    } else if (isRepeat === 'playlist' || currentTrackIndex < tracks.length - 1 || isShuffle) {
      handleNextTrack();
    } else {
      setIsPlaying(false);
      setCurrentTime(0);
    }
  };

  // Music handlers
  const handlePlayToggle = () => {
    if (tracks.length === 0) return;
    setIsPlaying(!isPlaying);
  };

  const handleTrackSelect = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  const getRandomIndex = () => {
    if (tracks.length <= 1) return 0;
    let randomIndex = currentTrackIndex;
    while (randomIndex === currentTrackIndex) {
      randomIndex = Math.floor(Math.random() * tracks.length);
    }
    return randomIndex;
  };

  const handleNextTrack = () => {
    if (tracks.length === 0) return;
    if (isShuffle) {
      setCurrentTrackIndex(getRandomIndex());
    } else {
      setCurrentTrackIndex((currentTrackIndex + 1) % tracks.length);
    }
  };

  const handlePrevTrack = () => {
    if (tracks.length === 0) return;
    if (currentTime > 3) {
      if (audioRef.current) audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    if (isShuffle) {
      setCurrentTrackIndex(getRandomIndex());
    } else {
      let prevIndex = currentTrackIndex - 1;
      if (prevIndex < 0) {
        prevIndex = tracks.length - 1;
      }
      setCurrentTrackIndex(prevIndex);
    }
  };

  const handleShuffleToggle = () => {
    setIsShuffle(!isShuffle);
  };

  const handleRepeatToggle = () => {
    if (isRepeat === 'none') {
      setIsRepeat('playlist');
    } else if (isRepeat === 'playlist') {
      setIsRepeat('track');
    } else {
      setIsRepeat('none');
    }
  };

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleLikeToggle = (trackId: string) => {
    const updated = new Set(likedTrackIds);
    if (updated.has(trackId)) {
      updated.delete(trackId);
    } else {
      updated.add(trackId);
    }
    setLikedTrackIds(updated);
    localStorage.setItem('spotify_liked_tracks', JSON.stringify(Array.from(updated)));
  };

  const activeTrack = tracks[currentTrackIndex];

  const playbackState: PlaybackState = {
    currentTrackIndex,
    isPlaying,
    isShuffle,
    isRepeat,
    volume,
    isMuted,
    currentTime,
    duration,
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-black overflow-hidden font-sans text-white select-none">
      {/* Hidden audio tag doing all native playback */}
      <audio
        ref={audioRef}
        src={activeTrack?.url}
        onTimeUpdate={handleTimeUpdate}
        onDurationChange={handleDurationChange}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        className="hidden"
      />

      {/* Main interface layout */}
      <div className="flex flex-row flex-grow min-h-0 w-full">
        <Sidebar
          tracks={tracks}
          currentTrackIndex={currentTrackIndex}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onTrackSelect={handleTrackSelect}
          likedTrackIds={likedTrackIds}
        />

        {viewMode === 'player' ? (
          <MainContent
            tracks={tracks}
            currentTrackIndex={currentTrackIndex}
            isPlaying={isPlaying}
            onTrackSelect={handleTrackSelect}
            onPlayToggle={handlePlayToggle}
            likedTrackIds={likedTrackIds}
            onLikeToggle={handleLikeToggle}
          />
        ) : (
          <CodeViewer />
        )}
      </div>

      {/* Audio player bar */}
      <PlayerBar
        track={activeTrack}
        playbackState={playbackState}
        onPlayToggle={handlePlayToggle}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        onShuffleToggle={handleShuffleToggle}
        onRepeatToggle={handleRepeatToggle}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onMuteToggle={handleMuteToggle}
        isLiked={activeTrack ? likedTrackIds.has(activeTrack.id) : false}
        onLikeToggle={() => activeTrack && handleLikeToggle(activeTrack.id)}
      />
    </div>
  );
}
