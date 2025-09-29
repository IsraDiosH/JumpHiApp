import React, { FunctionComponent, useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import InputGlobal from "../../components/global/InputGlobal";
import ButtonLinear from "../../components/global/ButtonLinear";
import { useTheme } from "../../hooks/useTheme";
import { useNavigation } from "@react-navigation/native";
import { loginOwnProvider } from "../../../actions/auth/auth";
import { useAuth } from "../../hooks/useAuth";
import DecodeToken from "../../../configs/plugins/jwt.pugin";
import { TokenPayload } from "../../../infrastructure/entities/token.entity";

type credentialsLogin = {
    email: string | null;
    password: string | null;
}

const Login: FunctionComponent = (): React.JSX.Element => {

    const [credentials, setCredentials] = useState<credentialsLogin>({
        email: null,
        password: null,
    });

    const { setSession } = useAuth();
    const theme = useTheme();
    const navigation = useNavigation()

    const handleForgotPassword = () => {
        navigation.navigate('RecoverPasswordEmail' as never);
    }

    const handleLogin = async () => {

        if (!credentials.email || !credentials.password) {
            return Alert.alert('Hey!', 'All fields are required');
        }

        console.log('Credentials', credentials);
        const response = await loginOwnProvider(credentials.email, credentials.password);

        const decoderToken = new DecodeToken<TokenPayload>();
        const payloadToken = decoderToken.decode(response?.data?.token!);

        if (response.status === 200) {
            setSession({
                token: response.data!.token,
                isAuth: 'auth',
                idUser: payloadToken?.id,
                provider: 'own',
            });
            //setSession(response.data.token);
            //navigation.navigate('Home' as never);
            console.log('Login success', response.data);
        } else if (response.status === 400) {
            console.log('Login failed', response.error);
            Alert.alert('Hey!', 'Email or password incorrect');
        } else {
            console.log('Login failed', response.error);
            Alert.alert('Hey!', 'An error has ocurred');
        }

    }

    return (
        <View style={styles.container}>
            <View style={styles.containerImage}>
                <Image
                    source={require('../../assets/newlogo.png')}
                    style={{ width: 75, height: 75 }}
                    resizeMode="contain"
                />
                <View style={{ alignItems: 'center' }}>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            color: theme.theme?.text,
                            fontSize: 30,
                        }}
                    >
                        Sign in with email
                    </Text>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            color: theme.theme?.textSecondary,
                            fontSize: 14,
                        }}
                    >
                        Continue to Jump Hi and let's workout
                    </Text>
                </View>
            </View>
            <View style={styles.containerInputs}>
                <Text
                    style={{
                        fontFamily: 'BarlowCondensed-Regular',
                        color: theme.theme?.textSecondary,
                        fontSize: 14,
                    }}
                >
                    Enter your email
                </Text>
                <InputGlobal
                    value={''}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    props={{
                        autoCorrect: false,
                        autoComplete: 'email',
                    }}
                    placeholder='Email'
                    onChangeText={text => setCredentials(prevState => ({ ...prevState, email: text }))}
                    width='100%'
                    height={55}
                />
                <Text
                    style={{
                        fontFamily: 'BarlowCondensed-Regular',
                        color: theme.theme?.textSecondary,
                        fontSize: 14,
                    }}
                >Enter your password</Text>
                <InputGlobal
                    value={''}
                    autoCapitalize="none"
                    secureTextEntry
                    placeholder='Password'
                    onChangeText={text => setCredentials(prevState => ({ ...prevState, password: text }))}
                    width='100%'
                    height={55}
                />
            </View>
            <View style={styles.containerButtons}>
                <ButtonLinear
                    colors={['#F06F49', '#F06F49', '#F06F49']}
                    borderRadius={16}
                    text="Log In"
                    width="100%"
                    height={55}
                    textSize={30}
                    onPress={handleLogin}
                />
                <TouchableOpacity
                    onPress={handleForgotPassword}
                    style={styles.forgotStyleButton}
                >
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            color: theme.theme?.textSecondary,
                            fontSize: 18,
                        }}
                    >
                        Forgot password?
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerImage: {
        width: '100%',
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    containerInputs: {
        gap: 5,
        padding: 20,
    },
    containerButtons: {
        flex: 3,
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 20,
    },
    forgotStyleButton: {
        marginTop: 12,
        alignSelf: 'center',
    },
})

export default Login;
