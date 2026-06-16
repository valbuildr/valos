"use client";

import Window from "../Window";

export default function AboutOSWindow({ activeWindow, setActiveWindow, isShown, setIsShown }: {
    activeWindow: string;
    setActiveWindow: (v: string) => void;
    isShown: boolean;
    setIsShown: (v: boolean) => void;
}) {
    return (
        <Window title="About valOS" id="window-about" activeWindow={activeWindow} setActiveWindow={setActiveWindow} isShown={isShown} setIsShown={setIsShown}>
            <img className="rounded-full w-32 h-32" src="https://valbuilds.xyz/pfp.png" />
            <p className="font-bold text-2xl">About valOS</p>
            <p className="text-neutral-500 text-sm">v0.0.1-dev</p>
            <p>valOS is meant to help you learn about me, valbuilds. Feel free to explore!</p>
        </Window>
    )
}