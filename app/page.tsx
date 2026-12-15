import type { Metadata } from "next";
import { Player } from "./ui/Player";
import { GuestBook } from "./ui/GuestBook";

export const metadata: Metadata = {
  title: "The BeeFeeTees",
  description: "",
};

// {isPlaying ? (
//       <>
//         <img
//           src={"./images/hot.gif"}
//           className="absolute top-175 right-110"
//         />

//         <img
//           src={"./images/cats.gif"}
//           className="absolute top-170 left-170"
//         />
//         <img
//           src={"./images/guitar.gif"}
//           className="absolute top-70 left-85"
//         />
//         <img src={"./images/cat.gif"} className="absolute top-10 left-175" />
//       </>
//     ) : (
//       <>
//         <img
//           src={"./images/hot.png"}
//           className="absolute top-175 right-110"
//         />

//         <img
//           src={"./images/cats.png"}
//           className="absolute top-170 left-170"
//         />
//         <img
//           src={"./images/guitar.png"}
//           className="absolute top-70 left-85"
//         />
//         <img src={"./images/cat.png"} className="absolute top-10 left-175" />
//       </>
//     )}
export default function Home() {
  return (
    <>
      <img src="./images/logo.png" className="md:w-2lx w-xs" />
      <div className="flex flex-col lg:flex-row gap-10 place-content-center">
        <div className="flex-col items-center  justify-self-center place-content-center">
          <img src="./images/profile.jpg" className="md:w-xl w-3xs " />

          <h2
            className="text-lg
"
          >
            Beefeetees: /ˈbiːfi tiːz/
          </h2>
          <p>Lake City WA Power Trio - beefeetees@gmail.com</p>
        </div>
        <div>
          <Player />
        </div>
      </div>
      <div
        className="flex flex-col lg:flex-row gap-20  justify-center
            items-center
"
      >
        <div>
          <GuestBook />
        </div>
        <div>
          <h2 className="text-lg">Bongo Cam</h2>
          <img src="./images/buttslapping.gif" className="md:w-100 w-80" />
        </div>
      </div>
      <img src="https://hitscounter.dev/api/hit?url=https%3A%2F%2Fnanceville.github.io%2Fbeefeetees%2F&label=Visitor+Counter&icon=person-arms-up&color=%23000&message=&style=plastic&tz=UTC" />
    </>
  );
}
