import React, { useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Repeat1, Volume2, Volume1, Volume, VolumeX, Heart, Mic2, ListMusic } from 'lucide-react';
import { Track, PlaybackState } from '../types';

interface PlayerBarProps {
  track: Track | undefined;
  playbackState: PlaybackState;
  onPlayToggle: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onShuffleToggle: () => void;
  onRepeatToggle: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  isLiked: boolean;
  onLikeToggle: () => void;
}

export default function PlayerBar({
  track,
  playbackState,
  onPlayToggle,
  onNextTrack,
  onPrevTrack,
  onShuffleToggle,
  onRepeatToggle,
  onSeek,
  onVolumeChange,
  onMuteToggle,
  isLiked,
  onLikeToggle,
}: PlayerBarProps) {
  const isDraggingSeek = useRef(false);

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    onSeek(value);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onVolumeChange(parseFloat(e.target.value) / 100);
  };

  const getVolumeIcon = () => {
    if (playbackState.isMuted || playbackState.volume === 0) {
      return <VolumeX className="w-5 h-5 text-gray-400" />;
    }
    if (playbackState.volume < 0.3) {
      return <Volume className="w-5 h-5 text-gray-300" />;
    }
    if (playbackState.volume < 0.7) {
      return <Volume1 className="w-5 h-5 text-gray-300" />;
    }
    return <Volume2 className="w-5 h-5 text-gray-300" />;
  };

  const seekPercentage = playbackState.duration > 0 
    ? (playbackState.currentTime / playbackState.duration) * 100 
    : 0;

  return (
    <footer className="h-24 bg-[#181818] border-t border-[#282828] px-4 flex justify-between items-center z-50 shrink-0 select-none">
      {/* Left section: Track metadata info */}
      <div className="flex items-center gap-4 w-[30%] min-w-[180px] truncate">
        {track ? (
          <>
            <div className="w-14 h-14 bg-[#282828] rounded overflow-hidden shadow shrink-0">
              <img
                src={track.cover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=100'}
                alt={track.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="truncate pr-2">
              <div className="text-sm font-medium text-white truncate hover:underline cursor-pointer" title={track.title}>
                {track.title}
              </div>
              <div className="text-xs text-[#b3b3b3] truncate hover:underline hover:text-white cursor-pointer mt-0.5" title={track.artist}>
                {track.artist}
              </div>
            </div>
            <button
              onClick={onLikeToggle}
              className={`hover:scale-105 active:scale-95 transition-transform duration-100 ${
                isLiked ? 'text-[#1db954]' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Heart className={`w-4.5 h-4.5 ${isLiked ? 'fill-[#1db954]' : ''}`} />
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-[#121212] rounded flex items-center justify-center border border-[#282828]">
              <VolumeX className="w-6 h-6 text-gray-600" />
            </div>
            <div className="text-sm text-gray-500 font-medium">Select a track to play</div>
          </div>
        )}
      </div>

      {/* Center section: Media controls and Seek slider */}
      <div className="flex flex-col items-center gap-2 w-[40%] max-w-[600px]">
        {/* Buttons */}
        <div className="flex items-center gap-5 sm:gap-6">
          <button
            onClick={onShuffleToggle}
            className={`transition-colors duration-200 relative py-1 ${
              playbackState.isShuffle ? 'text-[#1db954]' : 'text-gray-400 hover:text-white'
            }`}
            title="Shuffle"
          >
            <Shuffle className="w-5 h-5" />
            {playbackState.isShuffle && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1db954]" />
            )}
          </button>

          <button
            onClick={onPrevTrack}
            className="text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
            title="Previous"
            disabled={!track}
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={onPlayToggle}
            className="w-8 h-8 rounded-full bg-white hover:scale-105 active:scale-95 text-black flex items-center justify-center transition-transform disabled:opacity-40 disabled:pointer-events-none"
            title={playbackState.isPlaying ? 'Pause' : 'Play'}
            disabled={!track}
          >
            {playbackState.isPlaying ? (
              <Pause className="w-4.5 h-4.5 fill-black text-black" />
            ) : (
              <Play className="w-4.5 h-4.5 fill-black text-black translate-x-0.5" />
            )}
          </button>

          <button
            onClick={onNextTrack}
            className="text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
            title="Next"
            disabled={!track}
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={onRepeatToggle}
            className={`transition-colors duration-200 relative py-1 ${
              playbackState.isRepeat !== 'none' ? 'text-[#1db954]' : 'text-gray-400 hover:text-white'
            }`}
            title={
              playbackState.isRepeat === 'track' 
                ? 'Repeat One' 
                : playbackState.isRepeat === 'playlist' 
                  ? 'Repeat Playlist' 
                  : 'Enable Repeat'
            }
          >
            {playbackState.isRepeat === 'track' ? (
              <Repeat1 className="w-5 h-5" />
            ) : (
              <Repeat className="w-5 h-5" />
            )}
            {playbackState.isRepeat !== 'none' && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1db954]" />
            )}
          </button>
        </div>

        {/* Progress seek bar */}
        <div className="flex items-center w-full gap-2.5">
          <span className="text-[11px] text-[#b3b3b3] min-w-[32px] text-right">
            {formatTime(playbackState.currentTime)}
          </span>
          
          <div className="flex-grow relative h-1.5 group flex items-center">
            <input
              type="range"
              min="0"
              max={playbackState.duration || 100}
              value={playbackState.currentTime || 0}
              onChange={handleSeekChange}
              onMouseDown={() => { isDraggingSeek.current = true; }}
              onMouseUp={() => { isDraggingSeek.current = false; }}
              className="absolute inset-0 w-full h-1 opacity-0 cursor-pointer z-10"
              disabled={!track}
            />
            {/* Custom slider track background */}
            <div className="absolute inset-x-0 h-1 bg-[#535353] rounded-full" />
            {/* Filled progress overlay */}
            <div 
              style={{ width: `${seekPercentage}%` }}
              className="absolute left-0 h-1 bg-white rounded-full group-hover:bg-[#1db954] transition-colors"
            />
            {/* Handle handle knob */}
            <div 
              style={{ left: `${seekPercentage}%` }}
              className="absolute w-3 h-3 bg-white rounded-full -translate-x-1/2 hidden group-hover:block pointer-events-none shadow"
            />
          </div>

          <span className="text-[11px] text-[#b3b3b3] min-w-[32px]">
            {formatTime(playbackState.duration)}
          </span>
        </div>
      </div>

      {/* Right section: Volume control and utility shortcuts */}
      <div className="flex items-center gap-3 w-[30%] justify-end min-w-[180px] max-sm:hidden">
        <button className="text-gray-400 hover:text-white transition-colors" title="Lyrics">
          <Mic2 className="w-4.5 h-4.5" />
        </button>
        <button className="text-gray-400 hover:text-white transition-colors" title="Queue">
          <ListMusic className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2.5 w-28 group">
          <button 
            onClick={onMuteToggle}
            className="text-gray-400 hover:text-white transition-colors shrink-0"
            title={playbackState.isMuted ? 'Unmute' : 'Mute'}
          >
            {getVolumeIcon()}
          </button>

          <div className="flex-grow relative h-1.5 flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={playbackState.isMuted ? 0 : playbackState.volume * 100}
              onChange={handleVolumeChange}
              className="absolute inset-0 w-full h-1 opacity-0 cursor-pointer z-10"
            />
            {/* Custom volume background */}
            <div className="absolute inset-x-0 h-1 bg-[#535353] rounded-full" />
            {/* Active volume level fill */}
            <div 
              style={{ width: `${playbackState.isMuted ? 0 : playbackState.volume * 100}%` }}
              className="absolute left-0 h-1 bg-white rounded-full group-hover:bg-[#1db954] transition-colors"
            />
            {/* Volume thumb indicator */}
            <div 
              style={{ left: `${playbackState.isMuted ? 0 : playbackState.volume * 100}%` }}
              className="absolute w-3 h-3 bg-white rounded-full -translate-x-1/2 hidden group-hover:block pointer-events-none shadow"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
