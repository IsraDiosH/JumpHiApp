/**
 * 
 * Hook para manejar la autenticacion de la aplicacion en todas sus etapas
 * 
 * @returns 
 */

import { useEffect, useMemo } from "react";
import useAuthStore from "../store/useAuth"
import { Alert, AlertStatic, Platform } from "react-native";
import { GoogleSignin, SignInResponse, statusCodes } from "@react-native-google-signin/google-signin";
import { appleAuth, AppleRequestResponse } from '@invertase/react-native-apple-authentication';
import { checkUsernameExist, loginAGProvider, signInUser, verifyExistEmail } from "../../actions/auth/auth";
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { AuthStoreRegister, ProviderType } from "../../infrastructure/interfaces/store/auth";
import useNotificationsStore from "../store/useNotificationsStore";
import messaging from '@react-native-firebase/messaging';
import { deleteFCMTokenServer } from "../../actions/user/user";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { returnLoginWithProvider } from "../../infrastructure/interfaces/hooks/useAuth";
import { TokenPayload } from "../../infrastructure/entities/token.entity";
import DecodeToken from "../../configs/plugins/jwt.pugin";

type providersResponse = {
    email: string;
    name: string;
    fullName?: string;
    provider: ProviderType;
}

// Configuracion de google sign in
Platform.OS === 'android' && (
    GoogleSignin.configure({
        webClientId: '368976362820-kvsodbmmfh4v213j1ppkkjbo7uuu34o8.apps.googleusercontent.com',
        profileImageSize: 512,
    })
)

export const useAuth = () => {

    const { tokenFCM, deleteTokenFCM } = useNotificationsStore(state => state);
    const providerSession = useAuthStore(state => state.session.provider);
    const authed = useAuthStore(state => state.session.isAuth);
    const setSession = useAuthStore(state => state.setSession);
    
    const clearSessionState = useAuthStore(state => state.clearSession);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const checkExistEmail = async (email: string) => await verifyExistEmail(email);
    const checkExistUsername = async (username: string) => await checkUsernameExist(username);

    const isAuth = useMemo(() => {
        return authed === 'auth';
    }, [authed]);

    useEffect(() => {
        if (appleAuth.isSupported) {
            return appleAuth.onCredentialRevoked(async () => {
                console.warn('If this function executes, User Credentials have been Revoked');
            });
        }
    }, []);

    const loginApple = async (): Promise<providersResponse> => {
        try {
            const appleAuthRequestResponse: AppleRequestResponse = await appleAuth.performRequest({
                requestedOperation: appleAuth.Operation.LOGIN,
                requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
            });

            if (!appleAuthRequestResponse.identityToken) {
                throw 'Apple Sign-In failed - no identify token returned';
            }

            console.log(appleAuthRequestResponse);
            const { identityToken, nonce, fullName } = appleAuthRequestResponse;
            const appleCredential: FirebaseAuthTypes.AuthCredential = auth.AppleAuthProvider.credential(identityToken, nonce);
            //agregar la autenticacion con firebase
            const firebaseCredential: FirebaseAuthTypes.UserCredential = await auth().signInWithCredential({
                providerId: appleCredential.providerId,
                token: appleCredential.token,
                secret: appleCredential.secret,
            });

            return {
                email: firebaseCredential.user.email!,
                name: fullName?.givenName!,
                fullName: firebaseCredential.user.displayName!,
                provider: 'apple'
            }

        } catch (error: any) {
            throw new Error(error);
        }
    }

    const loginGoogle = async (): Promise<providersResponse> => {
        try {

            if (!(await GoogleSignin.hasPlayServices())) {
                throw new Error('Google Play Services are not available');
            }

            const userInfo: SignInResponse = await GoogleSignin.signIn();

            // Si el usuario canceló, userInfo será null o undefined
            if (!userInfo?.data) {
                throw new Error('User cancelled the login flow');
            }

            const googleCredential = auth.GoogleAuthProvider.credential(userInfo.data?.idToken!);
            const firebaseCredential = await auth().signInWithCredential(googleCredential);

            if (!firebaseCredential.user.emailVerified) {
                throw new Error('Google email not verified');
            }

            return {
                email: userInfo.data?.user.email!,
                name: userInfo.data?.user.name!,
                fullName: userInfo.data?.user.givenName!,
                provider: 'google'
            }

        } catch (error: any) {
            if (error.code) {
                switch (error.code) {
                    case statusCodes.SIGN_IN_CANCELLED:
                        throw new Error('User cancelled the login flow');
                    case statusCodes.IN_PROGRESS:
                        throw new Error('Operation (eg. sign in) already in progress');
                    case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                        throw new Error('Play services not available or outdated');
                    default:
                        throw new Error(error.message || 'An error occurred during Google sign in');
                }
            }
            throw error;
        }
    }

    const loginWithProvider = async (provider: ProviderType): Promise<returnLoginWithProvider> => {
        let response;
        try {
            if (provider === 'google') {
                response = await loginGoogle();
                console.log(response);
            } else if (provider === 'apple') {
                response = await loginApple();
            } else {
                throw new Error('Provider not supported');
            }

            if (!response) {
                throw new Error('User cancelled the login flow');
            }
            
            const { data, status } = await loginAGProvider(response.email);            

            const decoderToken = new DecodeToken<TokenPayload>();
            const payloadToken = decoderToken.decode(data?.token!);

            if (status === 200) {
                console.log('logged');
                setSession({
                    token: data?.token,
                    provider: response.provider,
                    isAuth: 'auth',
                    idUser: payloadToken.id
                });
                return {
                    message: 'logged',
                    error: null
                };
            } else {
                setRegisterData({
                    email: response.email,
                    name: response.name,
                    validationEmailRequired: false,
                });
                return {
                    error: 'User not found',
                    message: 'new-user'
                };
            }

        } catch (error: any) {
            Alert.alert('Error', error.message, [{ text: 'OK' }]);
            return {
                error: error.message,
                message: 'cancelled'
            }
        }
    }

    const handleCleanFCMToken = async () => {
        if (tokenFCM) {
            await deleteFCMTokenServer(tokenFCM);
            await messaging().deleteToken();
            deleteTokenFCM();
        }
    }

    const handleLogoutProvider = async () => {
        switch (providerSession) {
            case 'google':
                    await GoogleSignin.signOut();
                break;
            case 'apple':
                    await appleAuth.performRequest({
                        requestedOperation: appleAuth.Operation.LOGOUT,
                    });
                break;
            case 'own':
            case null:
            case undefined:
                    console.warn('No provider session');
                break;
            default:
                    console.warn('Provider not supported');
                break;
        }
    }

    const globalLogout = async () => {
        try {
            await handleLogoutProvider();

            await handleCleanFCMToken();

            clearSessionState();
        } catch (error) {
            console.error(error);
        }
    }

    const createAccount = async (data: AuthStoreRegister) => {

        const form = new FormData();
        form.append('name', data.name);
        form.append('username', data.username);
        form.append('email', data.email);
        form.append('password', data.password);
        form.append('trainTime', data.trainTime);
        form.append('journey', data.journey);
        form.append('birthday', data.birthday!.toUTCString());
        form.append('birthdayCheck', data.birthdayCheck);
        form.append('parentAuthorization', data.parentsPermission);
        form.append('gendre', data.pronum);
        form.append('photo', data.image);
        form.append('location', null);
        form.append('dateStartPlaying', data.dateStartPlaying)
        form.append('metrics', JSON.stringify(data.metrics));
        form.append('hardHand', data.hardHand);
        form.append('positionPreferred', data.positionPreferred);
        form.append('teamsLiked', data.teamsLiked);
        form.append('skills', data.skills);
        form.append('finalGoal', data.finalGoal);
        form.append('playIn', JSON.stringify(data.playIn));
        form.append('trainAloneDays', data.trainAloneDays);
        form.append('trainInTeamDays', data.trainInTeamDays);
        form.append('equipment', data.equipment);
        form.append('validationEmailRequired', data.validationEmailRequired);

        return await signInUser(form);
    };

    const silentLogin = async () => {
        try {
            const silentLoggedBefore = await AsyncStorage.getItem('silentLogged');
            if (silentLoggedBefore) return;
    
            const oldSession = await AsyncStorage.getItem('session');

            if (oldSession) {
                console.warn('Old session detected - silent login');
                const sessionParsed = JSON.parse(oldSession);
                const { email } = sessionParsed;
    
                //Verificar si el email existe
                const { data, status } = await verifyExistEmail(email);
                if (data?.exist) {
                    //inicio de sesion silencioso
                    const newLogin = await loginAGProvider(email);
                    if (newLogin.status === 200) {
                        await AsyncStorage.setItem('silentLogged', 'true');

                        const decoderToken = new DecodeToken<TokenPayload>();
                        const payloadToken = decoderToken.decode(newLogin.data?.token!);


                        setSession({
                            token: newLogin.data?.token,
                            provider: 'own',
                            isAuth: 'auth',
                            idUser: payloadToken.id
                        });
                        return
                    } else {
                        clearSessionState();
                        return
                    }
                } else if (data?.error) {
                    //Matar la sesion si no se puede verificar el email
                    clearSessionState();
                    return
                }
            } else {
                console.warn('No old session detected - is new user');
            }
        } catch (error: any) {
            clearSessionState();
            Alert.alert('Hey there!', 'We have a problem with your session, please login again');
            return
        }
    }

    return {
        isAuth: isAuth,
        setSession: setSession,
        clearSession: clearSessionState,
        loginWithProvider: loginWithProvider,
        logout: globalLogout,
        checkExistEmail: checkExistEmail,
        checkExistUsername: checkExistUsername,
        createAccount: createAccount,
        silentLogin: silentLogin,
        sesionInfo: useAuthStore(state => state.session)
    }
}