// FileName: Library.js

import React from "react";
import { LibrarySong } from "./SongLibrary";

export function Library({
  songs,
  setCurrentSong,
  audioRef,
  isPlaying,
  setSongs,
  setLibraryStatus,
  libraryStatus,
}) {
  return (
    <div className=" bg-black border">
      <h2 style={{ color: "white" }}>All songs</h2>
      <div className="library-songs w-75">
        {songs.map((song) => (
          <div className="pt-5">
            <LibrarySong
              setSongs={setSongs}
              isPlaying={isPlaying}
              audioRef={audioRef}
              songs={songs}
              song={song}
              setCurrentSong={setCurrentSong}
              id={song.id}
              key={song.id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
