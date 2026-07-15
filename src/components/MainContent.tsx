import { useState } from 'react';
import { Play, Pause, Clock, Heart, Download, MoreHorizontal, Search, ChevronLeft, ChevronRight, Music } from 'lucide-react';
import { Track } from '../types';

interface MainContentProps {
  tracks: Track[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onTrackSelect: (index: number) => void;
  onPlayToggle: () => void;
  likedTrackIds: Set<string>;
  onLikeToggle: (trackId: string) => void;
}

export default function MainContent({
  tracks,
  currentTrackIndex,
  isPlaying,
  onTrackSelect,
  onPlayToggle,
  likedTrackIds,
  onLikeToggle,
}: MainContentProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter tracks based on search
  const filteredTracks = tracks.map((track, originalIndex) => ({
    ...track,
    originalIndex,
  })).filter(track => 
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeTrack = tracks[currentTrackIndex] || tracks[0];
  const isCurrentTrackLiked = activeTrack ? likedTrackIds.has(activeTrack.id) : false;

  return (
    <div className="flex-grow flex flex-col overflow-y-auto bg-gradient-to-b from-[#2c2c2c] via-[#121212] to-[#121212] select-none h-full pr-2">
      {/* Top sticky header */}
      <header className="h-16 px-8 flex justify-between items-center sticky top-0 z-10 bg-[#121212]/35 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-2 max-sm:hidden">
            <button className="w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-gray-500 cursor-not-allowed">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-8 h-8 rounded-full bg-black/70 flex items-center justify-center text-gray-500 cursor-not-allowed">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Search bar inside header */}
          <div className="relative w-64 max-sm:w-48">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search songs or artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#242424] text-white text-xs pl-9 pr-4 py-2 rounded-full focus:outline-none focus:ring-1 focus:ring-white/40 placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* User profile dropdown */}
        <div className="flex items-center gap-2 bg-black/70 py-1 pl-1 pr-3 rounded-full text-xs font-semibold text-white">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop"
            alt="Profile Avatar"
            className="w-7 h-7 rounded-full object-cover"
          />
          <span className="max-xs:hidden">Premium User</span>
        </div>
      </header>

      {/* Hero playlist banner */}
      <section className="flex items-end gap-6 px-8 py-6 min-h-[220px] bg-gradient-to-t from-black/50 to-transparent shrink-0">
        <div className="w-48 h-48 max-sm:w-32 max-sm:h-32 bg-[#282828] rounded-md shadow-2xl flex items-center justify-center overflow-hidden shrink-0">
          {activeTrack && activeTrack.cover ? (
            <img src={activeTrack.cover} alt="Playlist Cover" className="w-full h-full object-cover animate-fade-in" />
          ) : (
            <div className="text-gray-400 flex flex-col items-center">
              <Music className="w-16 h-16" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 text-white">
          <span className="text-xs font-bold tracking-wider uppercase">PLAYLIST</span>
          <h1 className="text-5xl max-sm:text-3xl font-extrabold tracking-tight">Spotify Featured Mix</h1>
          <p className="text-sm text-gray-400 max-w-xl line-clamp-2">
            Your ultimate ambient and groove compilation. Seamless play, seeking, and custom playlists built completely offline.
          </p>
          <div className="flex items-center gap-1 text-xs font-medium text-gray-300">
            <span className="font-bold text-white">Spotify SPA</span>
            <span className="w-1 h-1 rounded-full bg-gray-400 mx-1" />
            <span>{tracks.length} songs</span>
          </div>
        </div>
      </section>

      {/* Main controls bar */}
      <section className="flex items-center gap-6 px-8 py-4 shrink-0">
        <button
          onClick={onPlayToggle}
          className="w-14 h-14 rounded-full bg-[#1db954] hover:bg-[#1ed760] text-black flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 duration-100"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 fill-black" />
          ) : (
            <Play className="w-6 h-6 fill-black translate-x-0.5" />
          )}
        </button>

        <button 
          onClick={() => activeTrack && onLikeToggle(activeTrack.id)}
          className={`text-gray-400 hover:text-white transition-colors duration-200 ${isCurrentTrackLiked ? 'text-[#1db954]' : ''}`}
        >
          <Heart className={`w-8 h-8 ${isCurrentTrackLiked ? 'fill-[#1db954] text-[#1db954]' : ''}`} />
        </button>

        <button className="text-gray-400 hover:text-white transition-colors">
          <Download className="w-6 h-6" />
        </button>

        <button className="text-gray-400 hover:text-white transition-colors">
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </section>

      {/* Songs Table */}
      <section className="px-8 pb-10 flex-grow">
        {filteredTracks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">No songs match your search query.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-3 text-[#1db954] text-xs hover:underline"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <table className="w-full border-collapse text-left text-sm text-gray-400">
            <thead>
              <tr className="border-b border-white/10 uppercase text-xs tracking-wider font-semibold text-gray-400">
                <th className="py-2 px-4 w-12 text-center">#</th>
                <th className="py-2 px-4">Title</th>
                <th className="py-2 px-4 max-sm:hidden">Artist</th>
                <th className="py-2 px-4 w-20 text-right">
                  <Clock className="w-4 h-4 inline-block" />
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTracks.map((track, tableIndex) => {
                const isSelected = track.originalIndex === currentTrackIndex;
                const isLiked = likedTrackIds.has(track.id);

                return (
                  <tr
                    key={track.id || track.originalIndex}
                    onClick={() => onTrackSelect(track.originalIndex)}
                    className={`hover:bg-white/10 rounded group cursor-pointer transition-colors ${
                      isSelected ? 'bg-white/5 text-white' : ''
                    }`}
                  >
                    {/* Index or Audio animation */}
                    <td className="py-3 px-4 text-center">
                      {isSelected && isPlaying ? (
                        <div className="flex items-end justify-center gap-0.5 h-3.5 w-4 mx-auto pb-0.5">
                          <span className="w-0.5 bg-[#1db954] rounded-t animate-[bounce_1s_infinite_100ms] h-full" />
                          <span className="w-0.5 bg-[#1db954] rounded-t animate-[bounce_1s_infinite_400ms] h-2/3" />
                          <span className="w-0.5 bg-[#1db954] rounded-t animate-[bounce_1s_infinite_200ms] h-5/6" />
                        </div>
                      ) : (
                        <span className={`group-hover:hidden ${isSelected ? 'text-[#1db954] font-medium' : ''}`}>
                          {tableIndex + 1}
                        </span>
                      )}
                      <Play className="w-3.5 h-3.5 text-white fill-white hidden group-hover:inline-block mx-auto" />
                    </td>

                    {/* Cover art + Title */}
                    <td className="py-3 px-4 flex items-center gap-4">
                      <img
                        src={track.cover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=100'}
                        alt={track.title}
                        className="w-10 h-10 rounded object-cover shrink-0"
                      />
                      <div className="truncate pr-4">
                        <span className={`block font-medium truncate ${isSelected ? 'text-[#1db954]' : 'text-white'}`}>
                          {track.title}
                        </span>
                        <span className="text-xs text-gray-400 block truncate sm:hidden">
                          {track.artist}
                        </span>
                      </div>
                    </td>

                    {/* Artist */}
                    <td className="py-3 px-4 max-sm:hidden truncate">
                      <span className="text-gray-300 hover:text-white transition-colors">
                        {track.artist}
                      </span>
                    </td>

                    {/* Time or Like trigger */}
                    <td className="py-3 px-4 text-right pr-6">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onLikeToggle(track.id);
                          }}
                          className={`opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 ${
                            isLiked ? 'opacity-100 text-[#1db954]' : 'hover:text-white text-gray-400'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#1db954]' : ''}`} />
                        </button>
                        <span className="text-xs">{track.duration || '3:30'}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
