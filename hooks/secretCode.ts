import { useEffect, useState } from "react";

const code = [
    "ArrowUp", "ArrowUp",
    "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight",
    "ArrowLeft", "ArrowRight",
    "b", "a", "Enter",
];

export function useSecretCode(onSuccess: () => void) {
    const [sequence, setSequence] = useState<string[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setSequence((prev) => {
                const next = [...prev, e.key].slice(-code.length);
                if (next.join(",") === code.join(",")) {
                    onSuccess();
                    return [];
                }
                return next;
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onSuccess]);
}