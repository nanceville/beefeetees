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
        className="flex flex-col lg:flex-row gap-20
"
      >
        <GuestBook />
        <img src="./images/buttslapping.gif" className="w-100" />
      </div>
      <script
        type="text/javascript"
        src="https://www.freevisitorcounters.com/auth.php?id=3995d8f7f21ac8b3d1495fcb944ad992cfa9711b"
      ></script>
      <script
        type="text/javascript"
        src="https://www.freevisitorcounters.com/en/home/counter/1739318/t/2"
      ></script>
    </>
  );
}
