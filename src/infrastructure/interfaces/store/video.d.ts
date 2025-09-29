import { OnProgressData } from "react-native-video";



export type VideoStorage = {
    idVideo: string | null;
    duration: number;
    currentTime: number;
    onProgressVideo: OnProgressData;
    muted: boolean;
    paused: boolean;
    setData: (data: VideoStorage) => void;
    setOnProgressVideo: (data: OnProgressData) => void;
    setIdVideo: (id: string) => void;
    setDuration: (duration: number) => void;
    setCurrentTime: (currentTime: number) => void;
    setMuted: (muted: boolean) => void;
    setPaused: (paused: boolean) => void;
    clearData: () => void;
}