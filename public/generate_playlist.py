#!/usr/bin/env python3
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
        print("      (Running with standard filename-based fallback parsing for now)\n")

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
                relative_path = os.path.relpath(filepath, start=os.path.dirname(songs_dir))
                encoded_url = urllib.parse.quote(relative_path.replace('\\', '/'))
                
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
    main()
