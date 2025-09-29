import React, { FunctionComponent, useState } from "react";
import { Alert, Image, Text, TextStyle, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import InputGlobal from "../../../components/global/InputGlobal";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../hooks/useAuth";
import useAuthStore from "../../../store/useAuth";
import { credentialsGeneral } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";

const SetGeneralData: FunctionComponent = () => {

    const [credentials, setCredentials] = useState<credentialsGeneral>({
        email: '',
        password: '',
        confirmPassword: '',
    });

    const theme = useTheme();
    const { checkExistEmail } = useAuth();
    const { isTablet } = useResponsive();
    //const dispatch = useDispatch();
    const navigation = useNavigation();
    //const { startTimer } = useTimer();
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const openPrivacyPolicy = () => {
        navigation.navigate('PrivacyPolicy' as never);
    };

    const handleNavigate = async () => {
        // startTimer(() => {
        //     console.log('Timer ended, Register data cleared');
        //     analytics().logEvent('Register_Incloplete');
        // }, 30000);
        //analytics().logEvent('OmbardingInfo');

        if (!verifyEmail()) return;

        if ((credentials.password.length < 8 || credentials.confirmPassword.length < 8)) return
        if (credentials.password !== credentials.confirmPassword) return

        const existEmail = await checkExistEmail(credentials.email);
        if (existEmail.data?.exist) {
            Alert.alert('Hey bro!', 'The email already registered, try to login');
            return
        } else if (existEmail.data?.error) {
            Alert.alert('Sorry', 'I cant verify the email, try again later');
            return
        }

        setRegisterData({
            email: credentials.email,
            password: credentials.password,
            confirmPassword: credentials.confirmPassword,
            validationEmailRequired: true,
        });

        navigation.navigate('SignUp' as never)
    }

    const verifyEmail = () => {
        const regesx = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!regesx.test(credentials.email!)) {
            Alert.alert('Warning', 'Email empty or incorrect format');
            return false;
        }
        return true;
    };

    const labelInputStyle: TextStyle = {
        fontFamily: 'BarlowCondensed-Regular',
        fontSize: isTablet ? 30 : 18,
        color: theme.dark ? '#fff' : '#000',
    }

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={{
                backgroundColor: theme.dark ? '#000' : 'white',
                flexGrow: 1,
            }}
        >
            <View style={{
                paddingHorizontal: isTablet ? 60 : 20,
                flex: 1
            }}>
                <View
                    style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        flex: 1
                    }}>
                    <Image
                        source={require('../../../assets/newlogo.png')}
                        style={{
                            width: isTablet ? 150 : 75,
                            height: isTablet ? 150 : 75,
                        }}
                        resizeMode="contain"
                    />
                    <View>
                        <Text
                            style={{
                                textAlign: 'center',
                                fontFamily: 'BarlowCondensed-Regular',
                                fontSize: isTablet ? 40 : 25,
                                color: theme.dark ? '#fff' : '#000',
                            }}>
                            Sign Up
                        </Text>
                        <Text
                            style={{
                                textAlign: 'center',
                                fontFamily: 'BarlowCondensed-Regular',
                                fontSize: isTablet ? 25 : 15,
                                color: theme.dark ? '#fff' : '#545454',
                            }}>
                            Create an account to JumpHi
                        </Text>
                    </View>
                </View>
                <View style={{ gap: 16, flex: 9, paddingVertical: 20 }}>
                    <View style={{ gap: 8 }}>
                        <Text style={labelInputStyle}>
                            What's your email?
                        </Text>
                        <InputGlobal
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            onChangeText={(text) => setCredentials(prev => ({
                                ...prev,
                                email: text,
                            }))}
                            width="100%"
                            height={isTablet ? 80 : 50}
                            textSize={isTablet ? 30 : 18}
                            radius={7}
                            autoCapitalize='none'
                            props={{
                                autoComplete: 'email',
                                autoCorrect: false,
                            }}
                        />
                    </View>
                    <View style={{ gap: 8 }}>
                        <Text style={labelInputStyle}>Set your password</Text>
                        <InputGlobal
                            secureTextEntry
                            placeholder="Enter your password"
                            onChangeText={(text) => setCredentials(prev => ({
                                ...prev,
                                password: text,
                            }))}
                            width="100%"
                            height={isTablet ? 80 : 50}
                            textSize={isTablet ? 30 : 18}
                            radius={7}
                            autoCapitalize='none'
                            props={{
                                autoComplete: 'password'
                            }}
                        />
                        {
                            credentials.password && credentials.password!.length < 8 &&
                            <Text
                                style={{
                                    color: 'red',
                                    fontFamily: 'BarlowCondensed-Regular',
                                    fontSize: isTablet ? 20 : 15,
                                }}>
                                The password must have at least 8 characters
                            </Text>
                        }
                        <InputGlobal
                            secureTextEntry
                            placeholder="Confirm your password"
                            onChangeText={(text) => setCredentials(prev => ({
                                ...prev,
                                confirmPassword: text,
                            }))}
                            width="100%"
                            height={isTablet ? 80 : 50}
                            textSize={isTablet ? 30 : 18}
                            radius={7}
                            autoCapitalize='none'
                            props={{
                                autoComplete: 'password'
                            }}
                        />
                        {
                            credentials.password !== credentials.confirmPassword &&
                            <Text
                                style={{
                                    color: 'red',
                                    fontFamily: 'BarlowCondensed-Regular',
                                    fontSize: isTablet ? 20 : 15,
                                }}>
                                The passwords are not the same
                            </Text>
                        }
                    </View>
                </View>
                <View style={{ flex: 1, gap: 10, justifyContent: 'flex-end' }}>
                    <Text
                        style={[labelInputStyle, {
                            textAlign: 'center',
                        }]}
                        onPress={openPrivacyPolicy} >
                        By continuing, you agree to our{' '}
                        <Text>Privacy Policy</Text>
                    </Text>
                    <ButtonLinear
                        colors={['#F36E46', '#FF563D']}
                        borderRadius={7}
                        text="CONTINUE"
                        width={isTablet ? '50%' : '80%'}
                        aling="center"
                        height={isTablet ? 80 : 55}
                        textSize={isTablet ? 40 : 25}
                        onPress={handleNavigate}
                    />
                </View>
            </View>
        </KeyboardAwareScrollView>
    );
};

export default SetGeneralData;
