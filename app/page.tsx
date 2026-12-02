import type { Metadata } from "next";
import { Player } from "./ui/Player";
import { SideMenu } from "./ui/SideMenu";
import { LibrarySong } from "./ui/SongLibrary";

export const metadata: Metadata = {
  title: "The BeeFeeTees",
  description: "",
};

export default function Home() {
  return (
    <>
      <img src="./images/logo.png" className="w-100" />
      <div className="flex flex-row">
        <SideMenu />

        <Player />
      </div>
      <div className="flex flex-col  basis-full">
        <h1>Comments:</h1>
        <div className="flex flex-col w-200">
          <div className="p-3 border">
            {" "}
            <p className="mb-3">smooth tunes to listen too!</p>
            <p className="">Stacy 10:23pm 10/02/1996</p>
          </div>
          <div className="p-3 border">
            {" "}
            <p className="mb-3">smooth tunes to listen too!</p>
            <p className="">Stacy 10:23pm 10/02/1996</p>
          </div>
          <div className="p-3 border">
            {" "}
            <p className="mb-3">smooth tunes to listen too!</p>
            <p className="">Stacy 10:23pm 10/02/1996</p>
          </div>
          <div className="p-3 border">
            {" "}
            <p className="mb-3">smooth tunes to listen too!</p>
            <p className="">Stacy 10:23pm 10/02/1996</p>
          </div>
          <div className="p-3 border">
            {" "}
            <p className="mb-3">smooth tunes to listen too!</p>
            <p className="">Stacy 10:23pm 10/02/1996</p>
          </div>
        </div>
      </div>
    </>
  );
}
