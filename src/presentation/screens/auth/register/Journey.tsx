import React, { FunctionComponent, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { InputType } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";
import { calculateAge } from "../../../../configs/plugins/age.plugin";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Animated, { FadeIn } from "react-native-reanimated";
import InputGlobal from "../../../components/global/InputGlobal";
import ButtonLinear from "../../../components/global/ButtonLinear";
import TitleCreator from "../../../components/global/TitleCreator";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";

const Journey: FunctionComponent = () => {

    const theme = useTheme();
    const navigation = useNavigation();
    const { isTablet } = useResponsive();
    const bithday = useAuthStore(state => state.register.birthday);
    const ageState = useAuthStore(state => state.register.dateStartPlaying);
    const setDataRegister = useAuthStore(state => state.setRegisterState);
    const [age, setAge] = useState<number>(calculateAge(new Date(bithday!)));

    const handleNavigate = () => {

        if (!ageState) {
            Alert.alert('Error', 'Please fill all the fields');
            return;
        }

        if (ageState === 0) {
            Alert.alert('Hey!', 'Seriously? You started playing at 0 years old?');
            return;
        }

        if (ageState! < 0) {
            Alert.alert('Error', 'The age must be greater than 0');
            return;
        }

        if (ageState! > age) {
            Alert.alert('Error', 'The age must be less than your current age');
            return;
        }

        navigation.navigate('Hear' as never);
    }

    const inputs: Array<InputType> = [
        {
            placeholder: 'Your current age: ' + age,
            keyboardType: 'numeric',
            disabled: true,
        },
        {
            placeholder: 'Started playing at age',
            keyboardType: 'numeric',
            onChangeText: (value: string) => {
                setDataRegister({ 
                    dateStartPlaying: parseInt(value)
                });
            },
            disabled: false,
        }
    ]

    return (
        <KeyboardAwareScrollView contentContainerStyle={[styles.container, {
            backgroundColor: theme.dark ? '#000' : '#fff',
        }]}>
            <TitleCreator
                title="Share your journey with us!"
                subtitle="Tell us how old you are and when you started playing basketball"
            />
            <Animated.View
                entering={FadeIn.duration(500).delay(100)}
                style={styles.containerInputs}>
                {
                    inputs.map((input, index) => (
                        <InputGlobal
                            key={index}
                            placeholder={input.placeholder}
                            keyboardType={input.keyboardType}
                            onChangeText={input.onChangeText}
                            value={input?.value}
                            disabled={input.disabled}
                            width={isTablet ? '70%' : '90%'}
                            height={isTablet ? 80 : 50}
                            textSize={isTablet ? 30 : 18}
                            radius={7}
                        />
                    ))
                }
                <Animated.Text
                    entering={FadeIn.duration(1000).delay(100)}
                    style={[styles.disclaimer, {
                        fontSize: isTablet ? 25 : 15,
                        maxWidth: isTablet ? 750 : 400,
                        color: theme.dark ? '#fff' : '#545454',
                    }]}>
                    This will help us personalize your experience
                </Animated.Text>
            </Animated.View>
            <View style={styles.containerButton}>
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
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerInputs: {
        paddingVertical: 20,
        alignItems: 'center',
        gap: 15,
        flex: 9,
    },
    disclaimer: {
        fontFamily: 'BarlowCondensed-Light',
        color: '#545454',
    },
    containerButton: {
        justifyContent: 'flex-end',
        alignItems: 'center',
        flex: 2,
    }
});

export default Journey;
