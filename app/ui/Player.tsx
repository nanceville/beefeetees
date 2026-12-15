"use client";
import { useRef, useState } from "react";
import { MusicControls } from "./MusicControls";

// Importing DATA
import data from "./data";
import { Library } from "./Library";
export function Player() {
  const [songs, setSongs] = useState(data());
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [songInfo, setSongInfo] = useState({
    currentTime: 0,
    duration: 0,
    animationPercentage: 0,
  });
  const timeUpdateHandler = (e: any) => {
    const current = e.target.currentTime;
    const duration = e.target.duration;
    //calculating percentage
    const roundedCurrent = Math.round(current);
    const roundedDuration = Math.round(duration);
    const animation = Math.round((roundedCurrent / roundedDuration) * 100);
    console.log();
    setSongInfo({
      currentTime: current,
      duration,
      animationPercentage: animation,
    });
  };
  const songEndHandler = async () => {
    let currentIndex = songs.findIndex((song) => song.id === currentSong.id);

    await setCurrentSong(songs[(currentIndex + 1) % songs.length]);

    if (isPlaying) (audioRef as any).current.play();
  };
  return (
    <>
      <div className=" p-3 g flex flex-col gap-5">
        <div>
          <MusicControls
            songs={songs}
            songInfo={songInfo}
            setSongInfo={setSongInfo}
            audioRef={audioRef}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentSong={currentSong}
            setCurrentSong={setCurrentSong}
            setSongs={setSongs}
          />
          <audio
            onLoadedMetadata={timeUpdateHandler}
            onTimeUpdate={timeUpdateHandler}
            src={currentSong.audio}
            ref={audioRef}
            onEnded={songEndHandler}
          ></audio>
        </div>
        <Library
          setSongs={setSongs}
          isPlaying={isPlaying}
          audioRef={audioRef}
          songs={songs}
          setCurrentSong={setCurrentSong}
        />
      </div>
    </>
  );
}
