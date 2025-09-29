/**
 * @description: acciones de usuario por ejemplo editar, eliminar, crear, etc
 */

import { jumpHiApi } from "../../configs/http/jumpHiApi";
import { ResponseGetKick, ResponseGetKicks, responseRegisterFinishVideo } from "../../infrastructure/interfaces/https/responses";
import { FeedData, PlanDetail, ReturnDeleteFCMToken, ReturnFeedData, ReturnPlanApiCall } from "../../infrastructure/interfaces/https/user";

export const createFCMToken = async (token: String, oldToken?: string) => {
    try {

        let payload: any = {
            token: token
        };

        if (oldToken) {
            payload.oldToken = oldToken;
        }

        const dataUser = await jumpHiApi.post(`/users/create-push-token`, { 
            ...payload
         }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return {
            data: dataUser.data,
            status: dataUser.status
        };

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

export const deleteFCMTokenServer = async (token: String): Promise<ReturnDeleteFCMToken> => {
    try {
        const dataUser = await jumpHiApi.delete(`/users/delete-push-token/${token}`, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return {
            data: dataUser.data,
            status: dataUser.status
        };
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

export const getFeed = async (): Promise<ReturnFeedData> => {
    try {
        const response = await jumpHiApi.get<FeedData>('/users/obtener-feed');

        return {
            data: response.data,
            status: response.status
        };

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

export const getPlan = async (id: string): Promise<ReturnPlanApiCall> => {
    try {
        const response = await jumpHiApi.get<PlanDetail>('/users/get-newplan/' + id);

        return {
            data: response.data,
            status: response.status
        };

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

export const finishVideoRegister = async (id: string): Promise<responseRegisterFinishVideo> => {
    try {
        const response = await jumpHiApi.post(`/users/finish-video`, {
            idVideo: id
        });

        return {
            data: response.data,
            status: response.status
        };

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