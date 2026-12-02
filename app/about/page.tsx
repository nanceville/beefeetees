import { SideMenu } from "../ui/SideMenu";
import websiteData from "../ui/websiteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About BeeFeeTees",
  description: "",
};

export default function Page() {
  return (
    <>
      <img src="./images/logo.png" className="w-100" />
      <div className="flex flex-row">
        <SideMenu />
        <div className="flex flex-col">
          <h1>The BeeFeeTees</h1>
          <img src="https://m.media-amazon.com/images/I/81IW7NOXxxL.png" />
          <p>We just a couple of cats who love to jam out! </p>
        </div>
      </div>
    </>
  );
}
