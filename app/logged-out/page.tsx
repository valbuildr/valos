"use client";

import AboutOSWindow from "@/lib/components/windows/AboutOS";
import { useSecretCode } from "@/hooks/secretCode";

import * as React from "react";
import { useRouter } from "next/navigation";

import { CircleArrowRight } from "lucide-react";

export default function Page() {
    const router = useRouter();

    const audioRef = React.useRef<HTMLAudioElement>(null);

    React.useEffect(() => {
        fetch("/api/audio/logout")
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
    const [showOsInfo, setShowOsInfo] = React.useState(false);

    const [activeWindow, setActiveWindow] = React.useState("window-about");

    const [wallpaper, setWallpaper] = React.useState("/wallpaper/peak-bloom.png");

    const [pfp, setPfp] = React.useState("/fallback-user.png");
    const [displayName, setDisplayName] = React.useState("User");
    const [username, setUsername] = React.useState("username");

    React.useEffect(() => {
        const savedWallpaper = localStorage.getItem("wallpaper") ?? "/wallpaper/peak-bloom.png";
        setWallpaper(savedWallpaper);

        const savedPfp = localStorage.getItem("pfp") ?? "/fallback-user.png";
        setPfp(savedPfp);

        const savedDisplayName = localStorage.getItem("display-name") ?? "User";
        setDisplayName(savedDisplayName);

        const savedUsername = localStorage.getItem("username") ?? "username";
        setUsername(savedUsername);
    });

    const [secretUnlocked, setSecretUnlocked] = React.useState(false);

    useSecretCode(() => {
        setSecretUnlocked(true);

        if (audioRef.current) {
            audioRef.current.src = "/sounds/secret.mp3";
            audioRef.current.play().catch(() => { console.error("Couldn't play log on sound, maybe the user has autoplay off?") })
        }
    })

    return (
        <div className={`h-screen w-screen bg-[url(${wallpaper})] bg-cover bg-center`}>
            <audio ref={audioRef} />

            <div className="w-screen px-2 bg-white/90 flex items-center justify-between h-10">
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
                </div>
            ) : null}

            <AboutOSWindow activeWindow={activeWindow} setActiveWindow={setActiveWindow} isShown={showOsInfo} setIsShown={setShowOsInfo} />

            <div className="flex justify-center items-center mt-8 gap-6">
                <div className="bg-white/90 rounded-lg border-2 border-white p-4 grid justify-items-center">
                    <img className="w-24 h-24 rounded-full" src={pfp} />
                    <p className="text-center font-bold mt-2">{displayName}</p>
                    <p className="text-center">{username}</p>
                    <button className="w-fit mt-2 text-neutral-500 cursor-pointer items-center outline rounded-lg py-1 px-2" onClick={() => router.push("/home")}>Log In <CircleArrowRight className="ml-1 inline-block w-6 h-6" /></button>
                </div>
                {secretUnlocked ? (
                    <div className="bg-white/90 rounded-lg border-2 border-white p-4 grid justify-items-center">
                        <img className="w-24 h-24 rounded-full" src="/no-sue-pls.png" />
                        <p className="text-center font-bold mt-2">Nario</p>
                        <p className="text-center">nario</p>
                        <button className="w-fit mt-2 text-neutral-500 cursor-pointer items-center outline rounded-lg py-1 px-2" onClick={() => router.push("/secret-home")}>Log In <CircleArrowRight className="ml-1 inline-block w-6 h-6" /></button>
                    </div>
                ) : null}
            </div>
        </div>
    )
}