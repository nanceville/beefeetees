// FileName: LibrarySong.js
import { SongType } from "./websiteData";
export function LibrarySong({
  song,
  songs,
  setCurrentSong,
  audioRef,
  isPlaying,
  setSongs,
  id,
}: {
  song: SongType;
  songs: SongType[];
  setCurrentSong: Function;
  audioRef: any;
  isPlaying: Boolean;
  setSongs: Function;
  id: String;
}) {
  const songSelectHandler = async () => {
    await setCurrentSong(song);
    //active
    const newSongs = songs.map((song: SongType) => {
      if (song.id === id) {
        return {
          ...song,
          active: true,
        };
      } else {
        return {
          ...song,
          active: false,
        };
      }
    });
    setSongs(newSongs);
    //check if song is playing
    if (isPlaying) audioRef.current.play();
  };
  return (
    <div
      onClick={songSelectHandler}
      className={`library-song ${song.active ? "selected" : ""}`}
    >
      <div className="song-description">
        <h3>{song.songTitle}</h3>
        <h4>{song.album}</h4>
      </div>
    </div>
  );
}
