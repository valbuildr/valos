"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import SettingsWindow from "@/lib/components/windows/Settings";
import AboutOSWindow from "@/lib/components/windows/AboutOS";

export default function Home() {
  const router = useRouter();

  const audioRef = React.useRef<HTMLAudioElement>(null);

  React.useEffect(() => {
    fetch("/api/audio/login")
      .then(r => r.json())
      .then(({ file }) => {
        if (audioRef.current) {
          audioRef.current.src = file;
          audioRef.current.play().catch(() => { console.error("Couldn't play log on sound, maybe the user has autoplay off?") })
        }
      });
  }, [audioRef]);

  const [currentDate, setCurrentDate] = React.useState(new Date().toLocaleString());

  React.useEffect(() => {
    setTimeout(() => {
      setCurrentDate(new Date().toLocaleString());
    }, 1000);
  }, [currentDate]);

  const [showOsMenu, setShowOsMenu] = React.useState(false);
  const [showOsInfo, setShowOsInfo] = React.useState(true);
  const [showSettings, setShowSettings] = React.useState(false);

  const [activeWindow, setActiveWindow] = React.useState("window-about");

  const [wallpaper, setWallpaper] = React.useState("/wallpaper/peak-bloom.png");

  React.useEffect(() => {
    const savedWallpaper = localStorage.getItem("wallpaper") ?? "/wallpaper/peak-bloom.png";
    setWallpaper(savedWallpaper);
  });

  return (
    <div className={`h-screen w-screen bg-[url(${wallpaper})] bg-cover bg-center`}>
      <audio ref={audioRef} />

      <div className="w-screen px-2 bg-white/90 flex items-center justify-between">
        <div className="flex gap-1 items-center">
          <button className={`font-bold cursor-pointer p-2 ${showOsMenu ? "bg-purple-600 text-white" : ""}`} onClick={() => setShowOsMenu(!showOsMenu)}>valOS</button>
        </div>
        <div className="flex gap-2">
          <p>{currentDate}</p>
        </div>
      </div>


      {showOsMenu ? (
        <div className="bg-white rounded-lg w-xs absolute top-12 left-2 z-50 py-2">
          <button
            className="w-full hover:bg-purple-600 hover:text-white text-left px-2 cursor-pointer"
            onClick={() => {
              setShowOsInfo(true);
              setActiveWindow("window-about");
              setShowOsMenu(false);
            }}
          >
            <p>About valOS...</p>
          </button>
          <button
            className="w-full hover:bg-purple-600 hover:text-white text-left px-2 cursor-pointer"
            onClick={() => {
              setShowSettings(true);
              setActiveWindow("window-settings");
              setShowOsMenu(false);
            }}
          >
            <p>Settings</p>
          </button>
          <button
            className="w-full hover:bg-purple-600 hover:text-white text-left px-2 cursor-pointer"
            onClick={() => {
              setShowOsMenu(false);
            }}
          >
            <p>Launcher</p>
          </button>
          <hr className="border-neutral-300 my-2" />
          <button className="w-full hover:bg-purple-600 hover:text-white text-left px-2 cursor-pointer" onClick={() => router.push("/logged-out")}>
            <p>Log Out</p>
          </button>
          <button className="w-full text-neutral-300 text-left px-2 cursor-pointer" disabled>
            <p>Shut Down</p>
          </button>
        </div>
      ) : null}

      <AboutOSWindow activeWindow={activeWindow} setActiveWindow={setActiveWindow} isShown={showOsInfo} setIsShown={setShowOsInfo} />

      <SettingsWindow activeWindow={activeWindow} setActiveWindow={setActiveWindow} isShown={showSettings} setIsShown={setShowSettings} />
    </div>
  );
}
