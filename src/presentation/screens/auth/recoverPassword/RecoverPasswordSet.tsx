import React, { FunctionComponent, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TitleCreator from "../../../components/global/TitleCreator";
import InputGlobal from "../../../components/global/InputGlobal";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { useNavigation } from "@react-navigation/native";
import useResponsive from "../../../hooks/useResponsive";
import useAuthStore from "../../../store/useAuth";
import { setNewPasswordRecover } from "../../../../actions/auth/auth";

type credentials = {
    password: string,
    confirmPassword: string
}

const RecoverPasswordSet: FunctionComponent = () => {

    const [credentials, setCredentials] = useState<credentials>({
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState<boolean>(false);
    const navigation = useNavigation();
    const { isTablet, pTop, pBottom } = useResponsive();
    const { key, code } = useAuthStore(state => state.recoverAccount);
    const restoreRecoverState = useAuthStore(state => state.restoreRecoverAccount);


    const handleNavigate = async () => {


        if (credentials.password.length < 8) return;
        if (credentials.password !== credentials.confirmPassword) return;

        setLoading(true);
        const { status } = await setNewPasswordRecover(credentials.password, key!, code!);

        if (status === 200) {
            setLoading(false);
            restoreRecoverState();
            Alert.alert('Success', 'Your password has been changed successfully, please log in with your new password');
            return navigation.reset({
                index: 0,
                routes: [{ name: 'Presentation' as never }]
            });
        } else if (status === 404) {
            setLoading(false);
            return Alert.alert('hey!', 'User not found');
        } else if (status === 509) {
            setLoading(false);
            return Alert.alert('hey!', 'The code is incorrect');
        } else {
            setLoading(false);
            return Alert.alert('hey!', 'An error has occurred, please try again later');
        }

    }

    const Inputs = [
        {
            placeholder: 'New password',
            keyboardType: 'default',
            onChangeText: (value: string) => {
                setCredentials(prev => ({ ...prev, password: value.trim() }));
            }
        },
        {
            placeholder: 'Confirm new password',
            keyboardType: 'default',
            onChangeText: (value: string) => {
                setCredentials(prev => ({ ...prev, confirmPassword: value.trim() }));
            }
        }
    ]

    return (
        <KeyboardAwareScrollView contentContainerStyle={[styles.container, {
            paddingTop: pTop + 20,
            paddingBottom: pBottom
        }]}>
            <TitleCreator
                title="Set a new password"
                subtitle="Enter your new password"
            />
            <View style={styles.inputsContainer}>
                {
                    Inputs.map((input, index) => (
                        <>
                            <InputGlobal
                                key={index}
                                placeholder={input.placeholder}
                                secureTextEntry
                                onChangeText={input.onChangeText}
                                width={isTablet ? '50%' : '80%'}
                                height={isTablet ? 80 : 55}
                                value={index === 0 ? credentials.password : credentials.confirmPassword}
                            />
                            {
                                index === 0 && credentials.password.length < 8 && credentials.password !== '' && (
                                    <Text style={{ color: 'red' }}>The password must have at least 6 characters</Text>
                                )
                            }
                            {
                                index === 1 && credentials.confirmPassword !== credentials.password && credentials.confirmPassword !== '' && (
                                    <Text style={{ color: 'red' }}>The passwords do not match</Text>
                                )
                            }
                        </>
                    ))
                }
            </View>
            <View style={styles.containerButton}>
                <ButtonLinear
                    text="Set new password"
                    onPress={handleNavigate}
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                />
            </View>
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    inputsContainer: {
        flex: 9,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
    },
    containerButton: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    }
});

export default RecoverPasswordSet;
