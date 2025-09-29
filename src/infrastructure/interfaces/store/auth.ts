
export interface AuthStore {
    session: AuthStoreSession;
    register: AuthStoreRegister;
    recoverAccount: AuthStoreRecoverAccount;
    setRegisterState: (state: AuthStoreRegister) => void;
    restoreRegisterState: () => void;
    setRecoverAccount: (state: Partial<AuthStore['recoverAccount']>) => void;
    setSession: (state: Partial<AuthStore['session']>) => void;
    clearSession: () => void;
    restoreRecoverAccount: () => void;
}

export type ValidationAccountStatus = 'NewUser' | 'LogIn' | undefined;
export type authStatus = 'auth' | 'no-auth' | 'checking';
export type ProviderType = 'own' | 'google' | 'apple' | null;

type AuthStoreSession = {
    token: string | null;
    isAuth: authStatus;
    provider: ProviderType;
    idUser: string | null;
}

export type AuthStoreRegister = {
    email?: string;
    password?: string;
    confirmPassword?: string;
    name?: string;
    username?: string;
    birthday?: Date | null;
    birthdayCheck?: boolean;
    ima?: string;
    pronum?: string;
    parentsPermission?: boolean;
    neswteller?: boolean;
    trainTime?: number;
    dateStartPlaying?: number;
    journey?: string;
    skills?: string[];
    metrics?: {
        lb?: number;
        kg?: number;
        ft?: number;
        in?: number;
        cm?: number;
        ms: 'imperial' | 'metric';
    };
    hardHand?: string;
    positionPreferred?: string;
    teamsLiked?: string[];
    finalGoal?: string[];
    playIn?: {
        club: string | null;
        school: string | null;
    };
    trainAloneDays?: Array<number>;
    trainInTeamDays?: Array<number>;
    equipment?: string[];
    validationEmailRequired?: boolean;
    validationAccountStatus?: ValidationAccountStatus;
    image?: {
        uri: string;
        type: string;
        name: string;
    };
}

type AuthStoreRecoverAccount = {
    key?: string | null; //email or username
    code?: string | null;
    password?: string | null;
}