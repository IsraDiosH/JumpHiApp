/**
 * @description Auth actions example: login, logout, register, etc.
 */

import { jumpHiApi } from "../../configs/http/jumpHiApi";
import { LoginOwnResponse, verifyExistEmailType } from "../../infrastructure/interfaces/actions/auth";
import { PayloadCreateUser, PayloadVerifyEmail, recoverPasswordCodePayload, recoverPasswordCodeResponse, recoverPasswordEmailPayload, recoverPasswordEmailResponse, recoverPasswordSetPayload, recoverPasswordSetResponse, RegisterResponse, verifyEmailResponse } from "../../infrastructure/interfaces/https/auth";

export const loginOwnProvider = async (email: string, password: string) => {
    try {
        const response = await jumpHiApi.post<LoginOwnResponse>('/auth/user/login', {
            email: email,
            password: password
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        return {
            status: response.status,
            data: response.data
        }
    } catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const loginAGProvider = async (email: string) => {
    try {
        const response = await jumpHiApi.post<LoginOwnResponse>('/auth/user/login/apple', {
            email: email,
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        return {
            status: response.status,
            data: response.data
        }
    } catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const verifyExistEmail = async (email: string) => {
    try {
        const response = await jumpHiApi.post<verifyExistEmailType>('/auth/check/email', {
            email: email
        });

        return {
            data: response.data,
            status: response.status
        }
    } catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const checkUsernameExist = async (username: string) => {
    try {
        const response = await jumpHiApi.post<verifyExistEmailType>('/auth/check/username', {
            username: username
        });

        return {
            data: response.data,
            status: response.status
        }

    } catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const signInUser = async (formData: FormData): Promise<RegisterResponse> => {
    try {
        const dataUser = await jumpHiApi.post<PayloadCreateUser>('/auth/user/register', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return {
            data: dataUser.data,
            status: dataUser.status,

        }
    }
    catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const verifyAccountUser = async({ code }: { code: string }): Promise<verifyEmailResponse> => {
    try {
        const response = await jumpHiApi.post<PayloadVerifyEmail>('/auth/user/verification', {
            code: code,
        });

        return {
            data: response.data,
            status: response.status
        }

    } catch (error: any) {
        if (error.response) {
            //@ts-ignore
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            //@ts-ignore
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const recoverPasswordCode = async (key: string): Promise<recoverPasswordEmailResponse> => {
    try {
        const response = await jumpHiApi.post<recoverPasswordEmailPayload>('/auth/user/recover', {
            key: key
        });

        return {
            data: response.data,
            status: response.status,
        };

    } catch (error: any) {
        if (error.response) {
            //@ts-ignore
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            //@ts-ignore
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const recoverPasswordCodeVlidation = async (key: string, code: string): Promise<recoverPasswordCodeResponse> => {
    try {
        const response = await jumpHiApi.post<recoverPasswordCodePayload>('/auth/user/recover-validation', {
            key: key,
            code: code
        });

        return {
            data: response.data,
            status: response.status
        };

    } catch (error: any) {
        if (error.response) {
            //@ts-ignore
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            //@ts-ignore
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const setNewPasswordRecover = async (password: string, key: string, code: string): Promise<recoverPasswordSetResponse> => {
    try {
        const response = await jumpHiApi.post<recoverPasswordSetPayload>('/auth/user/recover-password', {
            password: password,
            key: key,
            code: code
        });

        return {
            data: response.data,
            status: response.status
        };

    } catch (error: any) {
        if (error.response) {
            //@ts-ignore
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            //@ts-ignore
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}