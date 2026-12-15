import type { Metadata } from "next";
import { Player } from "./ui/Player";
import { GuestBook } from "./ui/GuestBook";

export const metadata: Metadata = {
  title: "The BeeFeeTees",
  description: "",
};

export default function Home() {
  return (
    <>
      <img src="./images/logo.png" className="w-100" />
      <div className="flex flex-col lg:flex-row justify-center">
        <div className="">
          <img src="./images/profile.jpg" />
          <p> Lake City's Best Rock band</p>
        </div>
        <Player />
      </div>
      <div
        className="flex flex-col lg:flex-row gap-20  justify-center
            items-center
"
      >
        <GuestBook />
        <div>
          <p>Bongo Cam</p>
          <img src="./images/buttslapping.gif" className="w-100" />
        </div>
      </div>
      <img src="https://hitscounter.dev/api/hit?url=https%3A%2F%2Fnanceville.github.io%2Fbeefeetees%2F&label=Visitor+Counter&icon=display&color=%23fff&message=&style=flat&tz=UTC" />
    </>
  );
}
