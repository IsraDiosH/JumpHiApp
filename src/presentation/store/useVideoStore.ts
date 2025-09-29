import { create } from "zustand";
import { VideoStorage } from "../../infrastructure/interfaces/store/video";


const useVideoStore = create<VideoStorage>()(((set, get) => ({
    idVideo: null,
    duration: 0,
    currentTime: 0,
    onProgressVideo: {
        currentTime: 0,
        playableDuration: 0,
        seekableDuration: 0
    },
    muted: false,
    paused: true,
    setData: (data) => {
        set((current) => {
            return {
                ...current,
                ...data
            }
        })
    },
    clearData: () => {
        set(() => {
            return {
                idVideo: null,
                duration: 0,
                currentTime: 0,
                onProgressVideo: {
                    currentTime: 0,
                    playableDuration: 0,
                    seekableDuration: 0
                },
                muted: false,
                paused: true
            }
        })
    },
    setOnProgressVideo: (data) => {
        set((current) => {
            return {
                ...current,
                onProgressVideo: {
                    ...current.onProgressVideo,
                    ...data
                }
            }
        })
    },
    setIdVideo: (id) => {
        set((current) => {
            return {
                ...current,
                idVideo: id
            }
        })
    },
    setDuration: (duration) => {
        set((current) => {
            return {
                ...current,
                duration
            }
        })
    },
    setCurrentTime: (currentTime) => {
        set((current) => {
            return {
                ...current,
                currentTime
            }
        })
    },
    setMuted: (muted) => {
        set((current) => {
            return {
                ...current,
                muted
            }
        })
    },
    setPaused: (paused) => {
        set((current) => {
            return {
                ...current,
                paused
            }
        })
    }
})));

export default useVideoStore;