
export type notificationStorage = {
    tokenFCM: string | null;
    setTokenFCM: (token: string) => void;
    deleteTokenFCM: () => void;
}