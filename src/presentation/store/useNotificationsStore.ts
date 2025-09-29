import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { notificationStorage } from "../../infrastructure/interfaces/store/notifications";


const useNotificationsStore = create<notificationStorage>()(persist((set, get) => ({
    tokenFCM: null,
    setTokenFCM: (token: string) => {
        set(() => {
            return {
                tokenFCM: token
            }
        })
    },
    deleteTokenFCM: () => {
        set(() => {
            return {
                tokenFCM: null
            }
        })
    }
}), {
    name: 'notification-storage',
    storage: createJSONStorage(() => AsyncStorage),
}));

export default useNotificationsStore;