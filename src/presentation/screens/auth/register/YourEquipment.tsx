import { useNavigation } from "@react-navigation/native";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInLeft, PinwheelIn } from "react-native-reanimated";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import useAuthStore from "../../../store/useAuth";
import { TrainEquipment } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";
import ButtonLinear from "../../../components/global/ButtonLinear";
import TitleCreator from "../../../components/global/TitleCreator";
import { useAuth } from "../../../hooks/useAuth";
import DecodeToken from "../../../../configs/plugins/jwt.pugin";
import { TokenPayload } from "../../../../infrastructure/entities/token.entity";

const YourEquipment: FunctionComponent = () => {

    const [registerLoading, setRegisterLoading] = useState<Boolean>(false);

    const AnimatedRef = useRef(false);
    const AnimatedButton = Animated.createAnimatedComponent(TouchableOpacity);
    const AnimatedImage = Animated.createAnimatedComponent(Image);
    const navigation = useNavigation();
    const theme = useTheme();
    const { isTablet, pTop, pBottom } = useResponsive();

    const { createAccount, setSession } = useAuth();

    const equipment = useAuthStore(state => state.register.equipment);
    const finalState = useAuthStore(state => state.register);
    const setRegisterData = useAuthStore(state => state.setRegisterState);
    const clearRegisterData = useAuthStore(state => state.restoreRegisterState);

    //const { createAccount, handleLogin } = useLogin();

    useEffect(() => {
        const time = setTimeout(() => {
            AnimatedRef.current = true;
        }, 100)

        return () => clearTimeout(time);
    }, []);

    const trainEquipment: TrainEquipment[] = [
        { id: 1, value: 'Ball', title: 'Ball', image: require('../../../assets/signup/eball.png') },
        { id: 2, value: 'Cones', title: 'Cones', image: require('../../../assets/signup/econe.png') },
        { id: 3, value: 'Court', title: 'Court', image: require('../../../assets/signup/ecourt.png') },
        { id: 4, value: 'Hoop', title: 'Hoop', image: require('../../../assets/signup/ehoop.png') },
        { id: 5, value: 'Speed Leadder', title: 'Speed Ladder', image: require('../../../assets/signup/espeed.png') },
        { id: 6, value: 'Tennis Ball', title: 'Tennis Ball', image: require('../../../assets/signup/etball.png') }
    ]

    const handleNavigate = async () => {
        if (equipment!.length === 0 || !equipment) {
            Alert.alert('Please select your equipment');
            return;
        }
        setRegisterLoading(true);
        console.log(finalState, 'FINAL STATE');

        const response = await createAccount(finalState);
        console.log(response, 'RESPUESTA DEL REGISTRO DE USUARIO');
        
        const decoderToken = new DecodeToken<TokenPayload>();

        if (response.status === 200) {
            const decodedToken = decoderToken.decode(response.data?.token!);
            console.log(decodedToken);

            if (!decodedToken.verificateAccount) {
                Alert.alert('Please verify your account');
                setRegisterData({ validationAccountStatus: 'NewUser' });
                setSession({
                    token: response.data?.token,
                    provider: 'own',
                    isAuth: 'no-auth'
                });
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'RecoverPasswordCode' as never }],
                });
                return;
            }

            Alert.alert('Welcome to JUMPHI!');

            //enviar a la pantalla de notificaciones y pago

            setSession({
                token: response.data?.token,
                provider: 'own',
                isAuth: 'auth',
                idUser: decodedToken.id
            });

            clearRegisterData();

            setRegisterLoading(false);
        } else if (response.status === 400) {
            setRegisterLoading(false);
            //@ts-ignore
            Alert.alert('Error ocurred', JSON.stringify(response.error?.message || 'Unknown error'));
        } else {
            setRegisterLoading(false);
            Alert.alert('Error ocurred', JSON.stringify(response.error || 'Unknown error'));
        }
    }

    const handleSelectEquipment = (item: string) => {

        const existEquipment = equipment!.find(e => e === item);

        if (existEquipment) {
            setRegisterData({ equipment: equipment!.filter(e => e !== item) });
            return;
        }

        setRegisterData({ equipment: [...equipment!, item] });

    }

    const ItemTime: FunctionComponent<any> = ({ onPress, item, index, exist }) => (
        <AnimatedButton
            entering={
                AnimatedRef.current ? undefined :
                    FadeInLeft.delay(index * 100).duration(500)
            }
            onPress={onPress}
            style={{
                gap: isTablet ? 10 : 5,
                width: isTablet ? 300 : 100,
                height: isTablet ? 300 : 100,
                borderRadius: 7,
                borderWidth: 1,
                borderColor: exist ? '#F06F49' : '#545454',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: exist ?
                    '#F06F49' : 'transparent'
            }}>
            <Text style={{
                color: exist ?
                    '#fff' : theme.dark ? '#FFF' : '#545454',
                fontSize: isTablet ? 35 : 20,
                fontFamily: 'BarlowCondensed-SemiBold'
            }}>
                {item.title}
            </Text>
            <AnimatedImage
                entering={
                    AnimatedRef.current ? undefined :
                        PinwheelIn.delay(index * 120).duration(500)
                }
                source={item.image}
                style={{
                    width: isTablet ? 60 : 30,
                    height: isTablet ? 60 : 30,
                    tintColor: exist ? '#fff' : theme.dark ? '#FFF' : '#545454',
                }}
            />
        </AnimatedButton>
    )

    return (
        <View style={[styles.container, { backgroundColor: theme.dark ? '#000' : '#fff', }]}>
            <TitleCreator title="What training equipment do you have access to?" />
            <View style={[styles.content, {
                gap: isTablet ? 40 : 20,
                paddingTop: isTablet ? 40 : 20,
            }]}>
                {
                    trainEquipment.map((item, index) =>
                        <ItemTime
                            onPress={() => handleSelectEquipment(item.value)}
                            exist={equipment!.find(e => e === item.value)}
                            index={index}
                            item={item}
                        />
                    )
                }
            </View>
            <View style={styles.buttonContainer}>
                {
                    registerLoading && <ActivityIndicator color={theme.theme?.primary} size={isTablet? 40: 20} />
                }
                {
                    !registerLoading && <ButtonLinear
                        colors={['#F36E46', '#FF563D']}
                        borderRadius={7}
                        text="FINISH"
                        width={isTablet ? '50%' : '80%'}
                        aling="center"
                        height={isTablet ? 80 : 55}
                        textSize={isTablet ? 40 : 25}
                        onPress={handleNavigate}
                    />
                }
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 9,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        flexWrap: 'wrap',
    },
    buttonContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
});

export default YourEquipment;
