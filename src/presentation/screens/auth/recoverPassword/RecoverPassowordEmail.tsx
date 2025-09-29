import React, { FunctionComponent } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeIn, FadeInLeft } from "react-native-reanimated";
import InputGlobal from "../../../components/global/InputGlobal";
import ButtonLinear from "../../../components/global/ButtonLinear";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";
import { validateEmail } from "../../../../utils/regexExp/emailValidator";
import { recoverPasswordCode } from "../../../../actions/auth/auth";

type InputType = {
    placeholder: string,
    indicator: string,
    keyboardType: "numeric" | "default" | "email-address" | "phone-pad" | undefined,
    onChangeText: (text: string) => void,
}[]

const RecoverPasswordEmail: FunctionComponent = () => {

    const { isTablet, pTop, pBottom } = useResponsive();
    const theme = useTheme();
    const navigation = useNavigation();
    //const { key } = useSelector((state: AppState) => state.recoverAccount);
    //const dispatch = useDispatch();
    const setData = useAuthStore(state => state.setRecoverAccount)
    const key = useAuthStore(state => state.recoverAccount.key);
    
    const Inputs: InputType = [
        {
            placeholder: 'Email or Username',
            indicator: '@',
            keyboardType: "email-address",
            onChangeText: (value: string) => {
                console.log('value', value);
                setData({ key: value });
            }
        },
    ]

    const handleNavigation = async () => {

        console.log('key', key);
        if (!key) return Alert.alert('Hey!', 'You need to enter your email address or username to send you a code');

        if ( !validateEmail.test(key) ) {
            Alert.alert('Hey!', 'The email address is not valid');
            return;
        }

        const { data, status } = await recoverPasswordCode(key);

        if (status === 404) return Alert.alert('Hey!', 'The email address or username is not registered');
        if (status === 500) return Alert.alert('Hey!', 'We have a problem with the server, please try again later');
        
        Alert.alert('Put the code', 'We have sent you a code to your email address, please enter it in the next screen');

        navigation.navigate('RecoverPasswordCode' as never);
    }

    return (
        <SafeAreaView style={[styles.container, {
            backgroundColor: theme.dark ? '#000' : '#fff',
        }]}>
            <TitleCreator
                title="Send Email Code"
                subtitle="Please enter your email address to send you a code" 
            />
            <View style={styles.containerMetrics}>
                {
                    Inputs.map((item, index) => (
                        <Animated.View
                            entering={FadeInLeft.delay(200 * index)}
                            key={index}
                            style={[styles.itemInput, {
                                paddingHorizontal: isTablet ? 30 : 20,
                            }]}>
                            <InputGlobal
                                placeholder={item.placeholder}
                                keyboardType={item.keyboardType}
                                onChangeText={(text) => item.onChangeText(text)}
                                width={isTablet ? '80%' : '80%'}
                                height={isTablet ? 80 : 50}
                                textSize={isTablet ? 30 : 18}
                                radius={7}
                            />
                            <ButtonLinear
                                colors={['#F36E46', '#FF563D']}
                                borderRadius={7}
                                text={item.indicator}
                                width={isTablet ? '10%' : '18%'}
                                aling="center"
                                height={isTablet ? 80 : 50}
                                textSize={isTablet ? 40 : 25}
                                
                            />
                        </Animated.View>
                    ))
                }
                <Animated.Text
                    entering={FadeIn.duration(1000).delay(100)}
                    style={[styles.disclaimer, {
                        fontSize: isTablet ? 25 : 15,
                        maxWidth: isTablet ? 750 : 400,
                        color: theme.dark ? '#fff' : '#545454',
                        alignSelf: 'center',
                    }]}>
                    You need to enter your email address to send you a code
                </Animated.Text>
            </View>
            <View style={styles.containerButton}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="SEND CODE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={handleNavigation}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerMetrics: {
        flex: 9,
        gap: 20,
        paddingTop: 20,
    },
    containerButton: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    itemInput: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
    disclaimer: {
        fontFamily: 'BarlowCondensed-Light',
        color: '#545454',
    },
})

export default RecoverPasswordEmail;
