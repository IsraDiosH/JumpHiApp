import React, { FunctionComponent } from "react";
import { View, Text, StyleSheet, StatusBar, Platform, Image, TouchableOpacity, Dimensions, Button, Alert } from "react-native";
import Video, { FilterType } from 'react-native-video';
import useResponsive from "../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import { AppleButton } from '@invertase/react-native-apple-authentication';
import {
    GoogleSignin,
    GoogleSigninButton,
    statusCodes,
} from '@react-native-google-signin/google-signin';
import { useAuth } from "../../hooks/useAuth";
import { useNotification } from "../../hooks/useNotification";
import { ProviderType } from "../../../infrastructure/interfaces/store/auth";

const PresentationScreen: FunctionComponent = (): React.JSX.Element => {

    const { dWidth, dHeight } = useResponsive();
    const navigation = useNavigation();
    const { loginWithProvider } = useAuth();

    Platform.OS === 'android' && StatusBar.setBackgroundColor('transparent');
    Platform.OS === 'android' && StatusBar.setTranslucent(true);
    Platform.OS === 'android' && StatusBar.setBarStyle('light-content');

    const handleLoginProvider = async (provider: ProviderType) => {
        try {
            const response = await loginWithProvider(provider);
            
            if (response.message === 'new-user') {
                navigation.navigate('SignUp' as never);
            }

        } catch (error) {
            Alert.alert('Error', 'Error al iniciar sesión con ' + provider);
        }
    }

    return (
        <View style={styles.container}>
            <Video
                muted
                repeat
                resizeMode="cover"
                source={require('../../assets/videos/jumphi.mp4')}
                style={StyleSheet.absoluteFill}
            />
            <View style={styles.containerSecondary}>
                <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <Image
                        source={require('../../assets/imgs/logoSlogan.png')}
                        style={{ width: dWidth * 0.9, height: 200, left: 30 }}
                        resizeMode="contain"
                    />
                </View>
                <View style={{ flex: 1, justifyContent: 'flex-end', gap: 12 }}>
                    <TouchableOpacity
                        style={{ height: dHeight * 0.060, ...styles.buttonSIgnUp }}
                        onPress={() => navigation.navigate('GeneralData' as never)}
                    >
                        <Text style={styles.textButtons}>
                            Sign Up
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={{ height: dHeight * 0.060, ...styles.buttonLogin }}
                        onPress={() => navigation.navigate('Login' as never)}
                    >
                        <Text style={styles.textButtons}>
                            Login
                        </Text>
                    </TouchableOpacity>
                    {
                        Platform.OS === 'ios' && (
                            <AppleButton
                                buttonStyle={AppleButton.Style.BLACK}
                                buttonType={AppleButton.Type.SIGN_IN}
                                style={{
                                    width: "100%",
                                    height: dHeight * 0.060
                                }}
                                cornerRadius={10}
                                onPress={() => handleLoginProvider('apple')}
                            />
                        )
                    }
                    {
                        Platform.OS === 'android' && (
                            <GoogleSigninButton
                                style={{ width: "100%", height: dHeight * 0.060 }}
                                size={GoogleSigninButton.Size.Wide}
                                color={GoogleSigninButton.Color.Dark}
                                onPress={() => handleLoginProvider('google')}
                            />
                        )
                    }
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerSecondary: {
        flex: 1,
        gap: 12,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    buttonLogin: {
        width: "100%",
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF00',
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 10
    },
    buttonSIgnUp: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F06F49',
        borderRadius: 10,
        width: "100%"
    },
    textButtons: { color: "white", fontSize: 18, fontWeight: "600" },

});

export default PresentationScreen;
