"use client";
import websiteData from "./websiteData";
import { MenuItems, MoblieMenuItems } from "./MenuItems";
import React from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Menu() {
  const [showMoblieBar, setShowMoblieBar] = React.useState(false);
  const onClick = () => setShowMoblieBar(!showMoblieBar);

  return (
    <>
      <div className=" menu-top max-lg:collapse bg-base-200 w-full rounded-md ">
        <div className="collapse-title navbar menu-custom">
          <div className="navbar-start">
            <label
              htmlFor="navbar-1-toggle"
              className="btn btn-custom mr-5 min-xl:hidden"
              onClick={onClick}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                color="white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <a href="/">
              <h1 className="text-5xl">SQSN</h1>
            </a>
          </div>
        </div>
        {showMoblieBar ? (
          <div className=" xl:hidden mb-11">
            <div className=" m-2  text-xl">
              <MoblieMenuItems items={websiteData.pages} />
              <a className="btn m-3 btn-custom w-50" href="/donate">
                Donate
              </a>
              <ThemeToggle />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
