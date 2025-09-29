/**
 * Hook para manejar las notificaciones de la aplicacion en todas sus etapas
 * 
 * @returns 
 */

import { PermissionsAndroid, Platform } from "react-native";
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import useNotificationsStore from "../store/useNotificationsStore";
import { useAuth } from "./useAuth";
import { createFCMToken } from "../../actions/user/user";

export const useNotification = () => {

    const tokenSaved = useNotificationsStore(state => state.tokenFCM);
    const setTokenFCM = useNotificationsStore(state => state.setTokenFCM);
    const { isAuth } = useAuth();

    const listenerChangeToken = () => {
        messaging().onTokenRefresh(async (token) => {
            setTokenFCM(token);
            await createFCMToken(token);
        });
    }

    const requestPermissions = async () => {
        Platform.OS === 'ios' ? await messaging().requestPermission() :
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    }

    const verifyPermissions = async () => {
        const hasPermission: FirebaseMessagingTypes.AuthorizationStatus = await messaging().hasPermission();
        return hasPermission;
    }

    const checkTokenCreated = async () => {
        if (tokenSaved === null) return false;
        return true;
    }

    const createNotificationToken = async () => {
        try {
            const hasPermission = await verifyPermissions();

        if (hasPermission === FirebaseMessagingTypes.AuthorizationStatus.AUTHORIZED) {

            //verifica que haya sesion
            if (!isAuth) return;
            //verifica si ya se creo el token
            if (tokenSaved !== null) return;

            const token = await messaging().getToken();
            setTokenFCM(token)

            await createFCMToken(token);

            return true;
        }
        } catch (error) {
            return false
        }
    }

    return {
        requestPermissions,
        checkTokenCreated,
        verifyPermissions,
        createNotificationToken,
        listenerChangeToken
    }
}