// FileName: Song.js

export type SongType = {
  id: string;
  name: string;
  artist: string;
  audio: string;
  cover: string;
  active: boolean;
  color: string[];
};

export function Song({ currentSong }: { currentSong: SongType }) {
  return (
    <div className=" flex flex-col items-center justify-center w-100  bg-black border">
      <img src={currentSong.cover} alt={currentSong.name} />{" "}
      <h2>{currentSong.name}</h2>
      <h3>{currentSong.artist}</h3>
    </div>
  );
}

//
