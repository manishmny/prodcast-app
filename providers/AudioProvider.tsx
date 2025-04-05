"use client";

import { AudioContextType, AudioProps } from "@/types";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

const AudioContaxt = createContext<AudioContextType | undefined>(undefined);

const AudioProvider = ({ children }: { children: React.ReactNode }) => {
    const [audio, setAudio] = useState<AudioProps | undefined>();
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === '/create-podcast') {
            setAudio(undefined);
        }
    }, [pathname])

    return (
        <AudioContaxt.Provider value={{ audio, setAudio }}>
            {children}
        </AudioContaxt.Provider>
    )
}

export const useAudio = () => {
    const context = useContext(AudioContaxt);

    if(!context) throw new Error("useAudio must be within an AudioProvider");

    return context;
}

export default AudioProvider;