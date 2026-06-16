"use client";

import Window from "../Window";

import * as React from "react";
import { useRouter } from "next/navigation";

import { ChevronRight, Hand, Settings, SunMoon } from "lucide-react";

export default function SettingsWindow({ activeWindow, setActiveWindow, isShown, setIsShown }: {
    activeWindow: string;
    setActiveWindow: (v: string) => void;
    isShown: boolean;
    setIsShown: (v: boolean) => void;
}) {
    const router = useRouter();

    const [activeTab, setActiveTab] = React.useState("general");

    const [userPfp, setUserPfp] = React.useState("/fallback-user.png");
    const [userDisplayname, setUserDisplayName] = React.useState("User");
    const [userUsername, setUserUsername] = React.useState("user");

    const pfpRef = React.useRef<HTMLInputElement>(null);
    const displaynameRef = React.useRef<HTMLInputElement>(null);
    const usernameRef = React.useRef<HTMLInputElement>(null);

    const updateUser = () => {
        const newPfp = pfpRef.current?.value ?? userPfp;
        setUserPfp(newPfp);
        localStorage.setItem("pfp", newPfp);

        const newDisplayname = displaynameRef.current?.value ?? userDisplayname;
        setUserDisplayName(newDisplayname);
        localStorage.setItem("display-name", newDisplayname);

        const newUsername = usernameRef.current?.value ?? userUsername;
        setUserUsername(newUsername);
        localStorage.setItem("username", newUsername);
    }

    const [wallpaper, setWallpaper] = React.useState("/wallpaper/peak-bloom.png");
    const customWallpaperRef = React.useRef<HTMLInputElement>(null);

    const updateWallpaper = (wallpaper: string) => {
        setWallpaper(wallpaper);
        localStorage.setItem("wallpaper", wallpaper);
    }

    const [colorMode, setColorMode] = React.useState("light");

    const updateColorMode = (colorMode: string) => {
        setColorMode(colorMode);
        localStorage.setItem("color-mode", colorMode);
    }

    React.useEffect(() => {
        const savedPfp = localStorage.getItem("pfp") ?? "/fallback-user.png";
        setUserPfp(savedPfp);

        const savedDisplayName = localStorage.getItem("display-name") ?? "User";
        setUserDisplayName(savedDisplayName);

        const savedUsername = localStorage.getItem("username") ?? "user";
        setUserUsername(savedUsername);

        const savedWallpaper = localStorage.getItem("wallpaper") ?? "/wallpaper/peak-bloom.png";
        setWallpaper(savedWallpaper);

        const savedColorMode = localStorage.getItem("color-mode") ?? "light";
        setColorMode(savedColorMode);
    }, []);

    return (
        <Window title="Settings" id="window-settings" activeWindow={activeWindow} setActiveWindow={setActiveWindow} isShown={isShown} setIsShown={setIsShown} padding={false}>
            <div className="flex min-w-156 min-h-2xl h-full">
                <div className="min-w-54 h-full resize-x overflow-auto bg-white py-4">
                    <button
                        className={`w-full p-2 px-4 flex gap-3 items-center ${activeTab === "user"
                            ? "bg-purple-600 text-white"
                            : "hover:bg-neutral-200"
                            }`}
                        onClick={() => setActiveTab("user")}
                    >
                        <img className="w-10 h-10 rounded-full" src={userPfp} />
                        <div className="text-left">
                            <p className="font-medium">{userDisplayname}</p>
                            <p className="text-sm">{userUsername}</p>
                        </div>
                    </button>

                    <button
                        className={`mt-2 w-full p-2 px-4 flex gap-3 items-center ${activeTab === "general"
                            ? "bg-purple-600 text-white"
                            : "hover:bg-neutral-200"
                            }`}
                        onClick={() => setActiveTab("general")}
                    >
                        <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center">
                            <Settings className="text-white w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="font-medium">General</p>
                        </div>
                    </button>

                    <button
                        className={`w-full p-2 px-4 flex gap-3 items-center ${activeTab === "appearance"
                            ? "bg-purple-600 text-white"
                            : "hover:bg-neutral-200"
                            }`}
                        onClick={() => setActiveTab("appearance")}
                    >
                        <div className="w-6 h-6 bg-neutral-600 rounded-md flex items-center justify-center">
                            <SunMoon className="text-white w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="font-medium">Appearance</p>
                        </div>
                    </button>

                    <button
                        className={`w-full p-2 px-4 flex gap-3 items-center ${activeTab === "privacy"
                            ? "bg-purple-600 text-white"
                            : "hover:bg-neutral-200"
                            }`}
                        onClick={() => setActiveTab("privacy")}
                    >
                        <div className="w-6 h-6 bg-green-600 rounded-md flex items-center justify-center">
                            <Hand className="text-white w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="font-medium">Privacy & Security</p>
                        </div>
                    </button>
                </div>
                <div className="w-full h-full p-4">
                    {activeTab === "user" ? (
                        <>
                            <div className="rounded-lg p-2 flex flex-col items-center justify-center mb-2">
                                <img className="w-12 h-12 rounded-full" src={userPfp} />
                                <p className="font-bold text-xl mt-2">{userDisplayname}</p>
                                <p>{userUsername}</p>
                            </div>
                            <div className="rounded-lg bg-white divide-y divide-neutral-200">
                                <div className="flex justify-between w-full p-2">
                                    <label htmlFor="pfp" className="font-medium">Profile Picture</label>
                                    <input ref={pfpRef} id="pfp" type="url" className="border-b border-neutral-300 bg-neutral-50 rounded-t text-right" defaultValue={userPfp} />
                                </div>
                                <div className="flex justify-between w-full p-2">
                                    <label htmlFor="displayname" className="font-medium">Display Name</label>
                                    <input ref={displaynameRef} id="displayname" type="url" className="border-b border-neutral-300 bg-neutral-50 rounded-t text-right" defaultValue={userDisplayname} />
                                </div>
                                <div className="flex justify-between w-full p-2">
                                    <label htmlFor="username" className="font-medium">Username</label>
                                    <input ref={usernameRef} id="username" type="url" className="border-b border-neutral-300 bg-neutral-50 rounded-t text-right" defaultValue={userUsername} />
                                </div>
                                <div className="flex justify-end w-full p-2">
                                    <button onClick={updateUser} className="bg-purple-600 hover:bg-purple-700 cursor-pointer text-white rounded-lg py-1 px-3">Save</button>
                                </div>
                            </div>
                        </>
                    ) : null}
                    {activeTab === "general" ? (
                        <>
                            <div className="rounded-lg bg-white p-2 flex flex-col mb-2">
                                <div className="bg-blue-600 w-12 h-12 rounded-md flex items-center justify-center">
                                    <Settings className="text-white w-8 h-8" />
                                </div>
                                <p className="font-bold text-xl mt-2">General</p>
                                <p>Manage your overall experience.</p>
                            </div>
                            <div className="rounded-lg bg-white divide-y divide-neutral-200">
                                <button className="flex justify-between w-full p-2 cursor-pointer" onClick={() => router.push("/logged-out")}>
                                    <p className="font-medium">Log Out</p>
                                    <ChevronRight className="w-6 h-6 text-neutral-400" />
                                </button>
                            </div>
                        </>
                    ) : null}
                    {activeTab === "appearance" ? (
                        <>
                            <div className="rounded-lg bg-white p-2">
                                <p className="font-medium text-sm text-neutral-700 uppercase">Color Mode</p>
                                <div className="grid grid-cols-3 gap-2 mt-2">
                                    <button className="flex flex-col items-center justify-center" disabled>
                                        <img className={"aspect-square h-32 rounded-lg object-cover grayscale" + (colorMode === "system" ? " border-4 border-purple-500" : "")} src="/colormode/auto.png" />
                                        <p>Auto (System)</p>
                                    </button>
                                    <button className="flex flex-col items-center justify-center cursor-pointer">
                                        <img className={"aspect-square h-32 rounded-lg object-cover" + (colorMode === "light" ? " border-4 border-purple-500" : "")} src="/colormode/light.png" />
                                        <p>Light</p>
                                    </button>
                                    <button className="flex flex-col items-center justify-center" disabled>
                                        <img className={"aspect-square h-32 rounded-lg object-cover grayscale" + (colorMode === "dark" ? " border-4 border-purple-500" : "")} src="/colormode/dark.png" />
                                        <p>Dark</p>
                                    </button>
                                </div>
                                <p className="text-sm text-neutral-600">Color Modes are coming in a future update.</p>
                            </div>

                            <div className="rounded-lg bg-white p-2 mt-2">
                                <p className="font-medium text-sm text-neutral-700 uppercase">Default Wallpapers</p>
                                <div className="grid grid-cols-3 gap-2 mt-2">
                                    <button className="flex flex-col items-center justify-center cursor-pointer" onClick={() => updateWallpaper("/wallpaper/glass-circles.png")}>
                                        <img className={"aspect-video h-32 rounded-lg object-cover" + (wallpaper === "/wallpaper/glass-circles.png" ? " border-4 border-purple-500" : "")} src="/wallpaper/glass-circles.png" />
                                        <p>Glass Circles</p>
                                    </button>
                                    <button className="flex flex-col items-center justify-center cursor-pointer" onClick={() => updateWallpaper("/wallpaper/washington-monument.png")}>
                                        <img className={"aspect-video h-32 rounded-lg object-cover" + (wallpaper === "/wallpaper/washington-monument.png" ? " border-4 border-purple-500" : "")} src="/wallpaper/washington-monument.png" />
                                        <p>Washington Monument</p>
                                    </button>
                                    <button className="flex flex-col items-center justify-center cursor-pointer" onClick={() => updateWallpaper("/wallpaper/peak-bloom.png")}>
                                        <img className={"aspect-video h-32 rounded-lg object-cover" + (wallpaper === "/wallpaper/peak-bloom.png" ? " border-4 border-purple-500" : "")} src="/wallpaper/peak-bloom.png" />
                                        <p>Peak Bloom</p>
                                    </button>
                                </div>
                                <div className="mt-2 border-t border-neutral-200 flex justify-between w-full p-2">
                                    <label htmlFor="customwallpaper" className="font-medium">Custom Wallpaper</label>
                                    <input ref={customWallpaperRef} id="displayname" type="url" className="border-b border-neutral-300 bg-neutral-50 rounded-t text-right" defaultValue={wallpaper} />
                                </div>
                                <div className="mt-2 border-t border-neutral-200 flex justify-end w-full p-2">
                                    <button onClick={() => updateWallpaper(customWallpaperRef.current?.value!)} className="bg-purple-600 hover:bg-purple-700 cursor-pointer text-white rounded-lg py-1 px-3">Set</button>
                                </div>
                            </div>
                        </>
                    ) : null}
                    {activeTab === "privacy" ? (
                        <>
                            <div className="rounded-lg bg-white p-2 flex flex-col mb-2">
                                <div className="bg-green-600 w-12 h-12 rounded-md flex items-center justify-center">
                                    <Hand className="text-white w-8 h-8" />
                                </div>
                                <p className="font-bold text-xl mt-2">Privacy & Security</p>
                                <p>Learn how data you input is handled.</p>
                            </div>
                            <div className="rounded-lg bg-white divide-y divide-neutral-200">
                                <button className="flex justify-between w-full p-2 cursor-pointer" onClick={() => console.log("hi")}>
                                    <p className="font-medium">Log Out</p>
                                    <ChevronRight className="w-6 h-6 text-neutral-400" />
                                </button>
                            </div>
                        </>
                    ) : null}
                </div>
            </div>
        </Window>
    )
}