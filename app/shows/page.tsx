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
        <div className="flex flex-col gap-3">
          <h1>Upcoming shows</h1>

          <div className="border p-2">
            <h3> your mom's house</h3>
            <p> January 5th, 6-4pm</p>
          </div>
          <div className="border p-2">
            <h3> your mom's house</h3>
            <p> January 5th, 6-4pm</p>
          </div>
          <div className="border p-2">
            <h3> your mom's house</h3>
            <p> January 5th, 6-4pm</p>
          </div>
          <div className="border p-2">
            <h3> your mom's house</h3>
            <p> January 5th, 6-4pm</p>
          </div>
        </div>
      </div>
    </>
  );
}
