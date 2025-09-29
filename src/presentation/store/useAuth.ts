import { create } from "zustand";
import { AuthStore } from "../../infrastructure/interfaces/store/auth";
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useAuthStore = create<AuthStore>()(persist((set, get) => ({
    recoverAccount: {
        key: null,
        code: null,
        password: null
    },
    session: {
        token: null,
        isAuth: 'checking',
        provider: null,
        idUser: null
    },
    register: {
        email: undefined,
        password: undefined,
        confirmPassword: undefined,
        firstName: undefined,
        lastName: undefined,
        birthdate: undefined,
        positionPreferred: undefined,
        metrics: {
            cm: 0,
            kg: 0,
            lb: 0,
            ms: 'imperial'
        },
        favoriteTeams: [],
        favoritePlayers: [],
        birthday: undefined,
        birthdayCheck: false,
        dateStartPlaying: undefined,
        equipment: [],
        finalGoal: [],
        hardHand: undefined,
        ima: undefined,
        image: undefined,
        journey: undefined,
        name: undefined,
        neswteller: false,
        parentsPermission: false,
        playIn: {
            club: '',
            school: '',
        },
        pronum: undefined,
        skills: [],
        teamsLiked: [],
        trainAloneDays: [],
        trainInTeamDays: [],
        trainTime: undefined,
        username: undefined,
        validationAccountStatus: undefined,
        validationEmailRequired: true,
    },
    setRecoverAccount: (state: Partial<AuthStore['recoverAccount']>) => {
        set((current) => {
            return {
                recoverAccount: {
                    ...current.recoverAccount,
                    ...state
                }
            }
        })
    },
    restoreRecoverAccount: () => {
        set((current) => {
            return {
                recoverAccount: {
                    key: null,
                    code: null,
                    password: null
                }
            }
        })
    },
    setRegisterState: (state: Partial<AuthStore['register']>) => {
        set((current) => {
            return {
                register: {
                    ...current.register,
                    ...state
                }
            }
        })
    },
    restoreRegisterState: () => {
        set((current) => {
            return {
                register: {
                    email: undefined,
                    password: undefined,
                    confirmPassword: undefined,
                    firstName: undefined,
                    lastName: undefined,
                    birthdate: undefined,
                    positionPreferred: undefined,
                    metrics: {
                        cm: 0,
                        kg: 0,
                        lb: 0,
                        ms: 'imperial'
                    },
                    favoriteTeams: [],
                    favoritePlayers: [],
                    birthday: undefined,
                    birthdayCheck: false,
                    dateStartPlaying: undefined,
                    equipment: [],
                    finalGoal: [],
                    hardHand: undefined,
                    ima: undefined,
                    image: undefined,
                    journey: undefined,
                    name: undefined,
                    neswteller: false,
                    parentsPermission: false,
                    playIn: {
                        club: '',
                        school: '',
                    },
                    pronum: undefined,
                    skills: [],
                    teamsLiked: [],
                    trainAloneDays: [],
                    trainInTeamDays: [],
                    trainTime: undefined,
                    username: undefined,
                    validationAccountStatus: undefined,
                    validationEmailRequired: true,
                }
            }
        })
    },
    setSession: (state: Partial<AuthStore['session']>) => {
        set((current) => {
            return {
                session: {
                    ...current.session,
                    ...state
                }
            }
        })
    },
    clearSession: () => {
        set((current) => {
            return {
                session: {
                    token: null,
                    isAuth: 'no-auth',
                    provider: null,
                    idUser: null
                }
            }
        })
    }
}), {
    name: 'auth-storage',
    storage: createJSONStorage(() => AsyncStorage)
}));

export default useAuthStore;