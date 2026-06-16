"use client";

import * as React from "react";

import { X, Maximize2, Minimize2, Minus } from "lucide-react";

export default function Window({ title, id, activeWindow, setActiveWindow, resizable = true, isShown, setIsShown, padding = true, children }: {
    title: string;
    id: string;
    activeWindow: string;
    setActiveWindow: (v: string) => void;
    resizable?: boolean;
    isShown: boolean;
    setIsShown: (v: boolean) => void;
    padding?: boolean;
    children: React.ReactNode;
}) {
    const [pos, setPos] = React.useState({ x: 25, y: 65 });
    const dragOffset = React.useRef({ x: 0, y: 0 });

    const [maximized, setMaximized] = React.useState(false);
    const prevPos = React.useRef({ x: 100, y: 100 });
    const windowRef = React.useRef<HTMLDivElement>(null);
    const prevSize = React.useRef({ width: 0, height: 0 });

    const toggleMaximize = () => {
        if (!maximized) {
            prevPos.current = pos;
            if (windowRef.current) {
                prevSize.current = {
                    width: windowRef.current.offsetWidth,
                    height: windowRef.current.offsetHeight,
                };
            }
            setPos({ x: 0, y: 40 });
        } else {
            setPos(prevPos.current);
        }
        setMaximized(v => !v);
    };

    const onMouseDown = (e: React.MouseEvent) => {
        if (maximized) return;

        dragOffset.current = {
            x: e.clientX - pos.x,
            y: e.clientY - pos.y,
        };

        const onMouseMove = (e: MouseEvent) => {
            setPos({
                x: e.clientX - dragOffset.current.x,
                y: e.clientY - dragOffset.current.y,
            });
        };

        const onMouseUp = () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    };

    return (
        <div
            className={`bg-white/90 backdrop-blur-md flex flex-col min-h-fit min-w-fit border-2 border-white absolute ${!isShown ? "hidden pointer-events-none" : ""} ${resizable ? "resize overflow-auto min-w-48 min-h-24" : "h-fit w-fit"} ${maximized ? "rounded-none" : "rounded-lg"}`}
            id={id}
            style={maximized
                ? { left: 0, top: 40, width: "100vw", height: "calc(100vh - 40px)" }
                : { left: pos.x, top: pos.y, width: prevSize.current.width || undefined, height: prevSize.current.height || undefined }
            }
            onClick={() => setActiveWindow(id)}
        >
            <div className="bg-white px-4 p-2 flex gap-2 items-center shrink-0 cursor-grab active:cursor-grabbing select-none" onMouseDown={onMouseDown}>
                <div className="flex gap-2 group">
                    <button
                        className={`rounded-full ${activeWindow === id ? "bg-red-500" : "bg-neutral-400 hover:bg-red-500"} w-4 h-4 flex items-center justify-center cursor-pointer`}
                        onClick={() => setIsShown(false)}
                    >
                        <X className={`opacity-0 group-hover:opacity-100 transition-opacity w-3 h-3 ${resizable && activeWindow === id ? "text-red-900" : "text-neutral-900"}`} />
                    </button>
                    <button
                        className={`rounded-full ${activeWindow === id ? "bg-yellow-500" : "bg-neutral-400 hover:bg-yellow-500"} w-4 h-4 flex items-center justify-center cursor-pointer`}
                        onClick={() => setIsShown(false)}
                    >
                        <Minus className={`opacity-0 group-hover:opacity-100 transition-opacity w-3 h-3 ${resizable && activeWindow === id ? "text-yellow-900" : "text-neutral-900"}`} />
                    </button>
                    <button
                        className={`rounded-full ${activeWindow === id ? "bg-green-500" : "bg-neutral-400 hover:bg-green-500"} ${!resizable ? "bg-neutral-400" : ""} w-4 h-4 flex items-center justify-center cursor-pointer`}
                        disabled={!resizable}
                        onClick={toggleMaximize}
                    >
                        <Maximize2 className={`opacity-0 group-hover:opacity-100 transition-opacity w-3 h-3 ${resizable && activeWindow === id ? "text-green-900" : "text-neutral-900"}`} />
                    </button>
                </div>
                <p className="font-bold ml-5">{title}</p>
            </div>
            <main className={`h-full overflow-auto ${padding ? "p-4" : ""}`}>
                {children}
            </main>
        </div>
    );
}