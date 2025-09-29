export type HTTPResponse = {
    message?: string;
    code?: string | number;
}

export type LoginOwnResponse = {
    token: string
} & HTTPResponse;

export type verifyExistEmailType = {
    exist: string;
    error: string;
} & HTTPResponse;