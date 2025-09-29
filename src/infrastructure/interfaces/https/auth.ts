import { ResponseHTTP } from "./responses";

export type PayloadCreateUser = {
    token: string;
    message: string;
}

export type RegisterResponse = {
    data?: PayloadCreateUser;
} & ResponseHTTP;

export type PayloadVerifyEmail = {
    token: string;
    message: string;
}

export type verifyEmailResponse = {
    data: PayloadVerifyEmail
} & ResponseHTTP;

export type recoverPasswordEmailPayload = {
    message: string;
}

export type recoverPasswordEmailResponse = {
    data: recoverPasswordEmailPayload
} & ResponseHTTP;

export type recoverPasswordCodePayload = {
    message: string;
}

export type recoverPasswordCodeResponse = {
    data: recoverPasswordCodePayload
} & ResponseHTTP;

export type recoverPasswordSetPayload = {
    message: string;
}

export type recoverPasswordSetResponse = {
    data: recoverPasswordSetPayload
} & ResponseHTTP;