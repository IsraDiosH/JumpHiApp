import React, { FunctionComponent, useState } from "react";
import { ActivityIndicator, Alert, Text, StyleSheet, View, Keyboard } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeIn } from "react-native-reanimated";
import ButtonLinear from "../../../components/global/ButtonLinear";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import { useNavigation } from "@react-navigation/native";
import { OtpInput } from "react-native-otp-entry";
import useAuthStore from "../../../store/useAuth";
import { recoverPasswordCodeVlidation, verifyAccountUser } from "../../../../actions/auth/auth";
import { useAuth } from "../../../hooks/useAuth";
import { useNotification } from "../../../hooks/useNotification";

const RecoverPasswordCode: FunctionComponent = () => {

    const [codeLength, setCodeLength] = useState(6);
    const [code, setCode] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false)

    const { verifyPermissions } = useNotification();
    const { email, validationAccountStatus } = useAuthStore((state) => state.register);
    const { key } = useAuthStore((state) => state.recoverAccount);
    const { isTablet, pTop, pBottom } = useResponsive();
    const theme = useTheme();
    const navigation = useNavigation();
    const { setSession } = useAuth();
    const setRecoverAccount = useAuthStore(state => state.setRecoverAccount);
    const clearRegisterData = useAuthStore(state => state.restoreRegisterState);

    const handleSubmit = async () => {
        if (code.length < 6) return Alert.alert('Complete the code, please')

        setLoading(true);

        if (key) {
            console.log('RECUPERACION DE CONTRSEÑA');
            const { data, status, error } = await recoverPasswordCodeVlidation(key, code)
            if ( status === 200) {
                setRecoverAccount({ code: code });
                Alert.alert('Put the new password', 'Please, put the new password')
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'RecoverPasswordSetNew' as never }]
                });
            } else if (status === 404) {
                Alert.alert('User not found', 'An error occurred while registering the user, try to log in by closing the app.')
            } else {
                Alert.alert('Something went wrong')
            }

        } else if (validationAccountStatus === 'NewUser') {
            console.log('VALIDACION DE CUENTA NUEVA');

            const response = await verifyAccountUser({
                code: code,
            });

            console.log(response);

            if (response.status === 200) {
                Alert.alert('falta ajustar pantalla de notificaciones y de pago')
                clearRegisterData();
                setSession({
                    isAuth: 'auth',
                    token: response.data.token,
                    provider: 'own',
                });
            } else if (response.status === 404) {
                Alert.alert('User not found', 'An error occurred while registering the user, try to log in by closing the app.')
            } else if (response.status === 400) {
                Alert.alert('User already verified', 'Please, close the app an login!')
            } else if (response.status === 409) {
                Alert.alert('Incorrect code', 'Please, put the correct code')
            } else {
                Alert.alert('Something went wrong')
            }

        } else {
            console.log('VALIDACION DE CUENTA EXISTENTE');
        }

        setLoading(false);
    };

    return (
        <KeyboardAwareScrollView contentContainerStyle={[styles.container, {
            backgroundColor: theme.dark ? '#000' : '#fff',
            paddingTop: pTop,
            paddingBottom: pBottom
        }]}>
            <TitleCreator
                title="Enter Verification Code"
                subtitle="Please enter the code we sent to your email"
            />
            <View style={styles.containerInputs}>
                <View style={styles.codeInputsContainer}>
                    <Text
                        style={{
                            color: theme.dark ? '#fff' : '#545454',
                            fontFamily: 'BarlowCondensed-Regular',
                            textAlign: 'center',
                            fontSize: isTablet ? 35 : 20,
                        }}
                    >
                        Enter the code sent to your email
                    </Text>
                    <OtpInput
                        numberOfDigits={6}
                        onFilled={(code) => {
                            setCode(code)
                            Keyboard.dismiss()
                        }}
                        focusColor={'#FF563D'}
                        type="numeric"
                        focusStickBlinkingDuration={500}
                        autoFocus
                        textInputProps={{
                            returnKeyType: 'done',
                            returnKeyLabel: 'done',
                            onSubmitEditing: () => handleSubmit(),
                        }}
                        theme={{
                            pinCodeTextStyle: {
                                ...styles.pinCodeText,
                                color: theme.dark ? '#fff' : '#545454',
                            }
                        }}
                    />
                </View>
                <Animated.View entering={FadeIn.duration(1000).delay(500)}>
                </Animated.View>
            </View>
            <Animated.Text
                selectable
                selectionColor={theme.dark ? '#fff' : '#545454'}
                entering={FadeIn.duration(1000).delay(100)}
                style={[styles.disclaimer, {
                    fontSize: isTablet ? 25 : 15,
                    maxWidth: isTablet ? 750 : 400,
                    color: theme.dark ? '#fff' : '#545454',
                    alignSelf: 'center',
                }]}
            >
                Enter the {codeLength}-digit code sent to your email
            </Animated.Text>
            <View style={styles.containerButton}>
                {
                    loading && (
                        <ActivityIndicator size="large" color={theme.dark ? '#fff' : '#000'} style={{ marginBottom: 20 }} />
                    )
                }
                {
                    !loading && (
                        <ButtonLinear
                            colors={['#F36E46', '#FF563D']}
                            borderRadius={7}
                            text="VERIFY"
                            width={isTablet ? '50%' : '80%'}
                            aling="center"
                            height={isTablet ? 80 : 55}
                            textSize={isTablet ? 40 : 25}
                            onPress={handleSubmit}
                        />
                    )
                }
            </View>
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    containerInputs: {
        flex: 9,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
    codeInputsContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    codeInputWrapper: {
        alignItems: 'center',
    },
    containerButton: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    disclaimer: {
        fontFamily: 'BarlowCondensed-Light',
        textAlign: 'center',
        marginTop: 20,
    },
    pinCodeText: {
        fontSize: 30,
        fontFamily: 'BarlowCondensed-Regular',
    }
});

export default RecoverPasswordCode;
