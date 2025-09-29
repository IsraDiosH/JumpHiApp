export type TokenPayload = {
    id: string;
    iat: number;
    exp: number;
    verificateAccount: boolean;
    email: string;
    username: string;
}