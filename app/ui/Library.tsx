// FileName: Library.js

import React from "react";
import { LibrarySong } from "./SongLibrary";
import { SongType } from "./Song";

export function Library({
  songs,
  setCurrentSong,
  audioRef,
  isPlaying,
  setSongs,
}: {
  songs: SongType[];
  setCurrentSong: Function;
  audioRef: any;
  isPlaying: SongType;
  setSongs: Function;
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
