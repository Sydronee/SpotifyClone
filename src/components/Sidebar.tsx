import { Home, Search, Library, PlusSquare, Heart, Music, FileCode } from 'lucide-react';
import { Track, ViewMode } from '../types';

interface SidebarProps {
  tracks: Track[];
  currentTrackIndex: number;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onTrackSelect: (index: number) => void;
  likedTrackIds: Set<string>;
}

export default function Sidebar({
  tracks,
  currentTrackIndex,
  viewMode,
  setViewMode,
  onTrackSelect,
  likedTrackIds,
}: SidebarProps) {
  return (
    <aside className="w-60 bg-black flex flex-col p-6 overflow-y-auto border-r border-[#1a1a1a] select-none h-full max-md:w-20 max-md:p-4 max-md:items-center">
      {/* Brand logo */}
      <div 
        className="flex items-center gap-2 text-xl font-bold text-white mb-6 cursor-pointer hover:opacity-90 transition-opacity max-md:mb-8"
        onClick={() => setViewMode('player')}
      >
        <Music className="w-7 h-7 text-[#1db954] shrink-0" />
        <span className="max-md:hidden">Spotify SPA</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-4 mb-6 w-full">
        <button
          onClick={() => setViewMode('player')}
          className={`flex items-center gap-4 text-sm font-semibold transition-colors duration-200 text-left w-full max-md:justify-center ${
            viewMode === 'player' ? 'text-white' : 'text-[#b3b3b3] hover:text-white'
          }`}
        >
          <Home className="w-[22px] h-[22px] shrink-0" />
          <span className="max-md:hidden">Home Player</span>
        </button>

        <button
          onClick={() => setViewMode('code-viewer')}
          className={`flex items-center gap-4 text-sm font-semibold transition-colors duration-200 text-left w-full max-md:justify-center ${
            viewMode === 'code-viewer' ? 'text-white' : 'text-[#b3b3b3] hover:text-white'
          }`}
        >
          <FileCode className="w-[22px] h-[22px] text-[#1db954] shrink-0" />
          <span className="max-md:hidden font-medium text-white bg-[#1db954]/10 px-2 py-0.5 rounded border border-[#1db954]/30 text-xs">
            Vanilla Codebase
          </span>
        </button>
      </nav>

      {/* Playlist Actions */}
      <div className="flex flex-col gap-3 w-full">
        <p className="text-[11px] font-bold text-[#b3b3b3] tracking-wider mb-2 max-md:hidden">PLAYLISTS</p>
        
        <div className="flex items-center gap-3 text-sm font-semibold text-[#b3b3b3] hover:text-white cursor-pointer transition-colors max-md:justify-center">
          <div className="p-1 bg-[#b3b3b3] text-black rounded-sm shrink-0">
            <PlusSquare className="w-4 h-4" />
          </div>
          <span className="max-md:hidden">Create Playlist</span>
        </div>

        <div className="flex items-center gap-3 text-sm font-semibold text-[#b3b3b3] hover:text-white cursor-pointer transition-colors max-md:justify-center">
          <div className="p-1 bg-gradient-to-br from-indigo-600 to-blue-300 text-white rounded-sm shrink-0">
            <Heart className="w-4 h-4 fill-white text-white" />
          </div>
          <span className="max-md:hidden">Liked Songs ({likedTrackIds.size})</span>
        </div>
      </div>

      <div className="h-[1px] bg-[#282828] my-4 w-full" />

      {/* Quick sidebar track listing */}
      <div className="flex flex-col gap-2.5 overflow-y-auto flex-grow w-full max-md:hidden pr-1 scrollbar-thin">
        <p className="text-[10px] font-bold text-[#777777] tracking-wider mb-1">YOUR TRACKS</p>
        {tracks.map((track, index) => {
          const isActive = index === currentTrackIndex && viewMode === 'player';
          return (
            <div
              key={track.id || index}
              onClick={() => {
                setViewMode('player');
                onTrackSelect(index);
              }}
              className={`text-xs cursor-pointer truncate py-1 transition-colors ${
                isActive 
                  ? 'text-[#1db954] font-semibold' 
                  : 'text-[#b3b3b3] hover:text-white'
              }`}
              title={`${track.title} - ${track.artist}`}
            >
              {track.title}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
