import { jumpHiApi } from "../../configs/http/jumpHiApi";
import { ResponseGetDailyProgress, ResponseGetRecentPLans, ResponseGetSkillRating, ResponseGetUser } from "../../infrastructure/interfaces/https/responses";
import { ReturnUpdateUser } from "../../infrastructure/interfaces/https/user";
import { EditProfileProps } from "../../presentation/screens/settings/EditProfile";
import { EditStatsProps } from "../../presentation/screens/settings/EditStats";

export const GetInforUser = async (idUser: string): Promise<ResponseGetUser> => {
    try {
        const response = await jumpHiApi.get(`users/${idUser}`);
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

export const GetDaylyProgress = async (): Promise<ResponseGetDailyProgress> => {
    try {
        const response = await jumpHiApi.get('users/daily-progress');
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

export const GetSkillRating = async () : Promise<ResponseGetSkillRating> => {
    try {
        const response = await jumpHiApi.get('users/progress-categories/662c114896d1db0238d31ef7');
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

export const GetRecentPlans = async () : Promise<ResponseGetRecentPLans> => {
    try {
        const response = await jumpHiApi.get('users/history-plan');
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


export const UpdateInfoUser = async (user: EditProfileProps, idUser: string, imageProfile?: string | null): Promise<ReturnUpdateUser> => {
    try {
        const formData = new FormData();
        formData.append('name', user.name);
        formData.append('username', user.username);
        formData.append('location', user.location || '');
        formData.append('birthday', user.birthdate || '');

        if (imageProfile && typeof imageProfile === 'string') {
            const fileName = imageProfile.split('/').pop() || `profile_${Date.now()}.jpg`;
            const fileType = `image/${fileName.split('.').pop()}`;
            
            formData.append('photo', {
                uri: imageProfile,
                type: fileType,
                name: fileName
            } as any);
        }
        
        const response = await jumpHiApi.put(`users/edit/${idUser}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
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
            };
        } else {
            return {
                error: 'Error de red o servidor fuera de línea',
                status: 0
            };
        }
    }
};

export const UpdateEstatsUser = async (user: EditStatsProps, idUser: string): Promise<ReturnUpdateUser> => {
    try {
        const response = await jumpHiApi.put(`users/edit/${idUser}`, user,{
            headers: {
                'Content-Type': 'application/json'
            }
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

