// FileName: Song.js

import React from "react";

export function Song({ currentSong }) {
  return (
    <div className=" flex flex-col items-center justify-center w-100  bg-black border">
      <img src={currentSong.cover} alt={currentSong.name} />{" "}
      <h2>{currentSong.name}</h2>
      <h3>{currentSong.artist}</h3>
    </div>
  );
}

//
