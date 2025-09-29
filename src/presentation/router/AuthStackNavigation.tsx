import { CardStyleInterpolators, createStackNavigator } from "@react-navigation/stack";
import Login from "../screens/auth/Login";
import PresentationScreen from "../screens/auth/PresentationScreen";
import { createNavigationContainerRef, DefaultTheme, NavigationContainer, NavigationRoute, ParamListBase } from "@react-navigation/native";
import { ImageBackground, KeyboardAvoidingView, StatusBar, StyleSheet, View } from "react-native";
import type { NavigationContainerState } from "../../infrastructure/interfaces/navigation/navigationContainers";
import { useEffect, useMemo, useState } from "react";
import SetGeneralData from "../screens/auth/register/SetGeneralData";
import SetAvatat from "../screens/auth/register/SetAvatat";
import Welcome from "../screens/auth/register/Welcome";
import Journey from "../screens/auth/register/Journey";
import HearAbout from "../screens/auth/register/HearAbout";
import Metrics from "../screens/auth/register/Metrics";
import StrongHand from "../screens/auth/register/StrongHand";
import GreatJob from "../screens/auth/register/GreatJob";
import Position from "../screens/auth/register/Position";
import FavoriteTeams from "../screens/auth/register/FavoriteTeams";
import UltimateGoal from "../screens/auth/register/UltimateGoal";
import LookingSkills from "../screens/auth/register/LookingSkills";
import TrainingGoal from "../screens/auth/register/TrainingGoal";
import AlmostThere from "../screens/auth/register/AlmostThere";
import CurrentClub from "../screens/auth/register/CurrentClub";
import IndividualTrain from "../screens/auth/register/IndividualTrain";
import YourEquipment from "../screens/auth/register/YourEquipment";
import SetCredentials from "../screens/auth/register/SetCredentials";
import HeaderReturn from "../components/global/HeaderReturn";
import StepperGlobal from "../components/global/StepperGlobal";
import useResponsive from "../hooks/useResponsive";
import { useTheme } from "../hooks/useTheme";
import RecoverPasswordEmail from "../screens/auth/recoverPassword/RecoverPassowordEmail";
import RecoverPasswordCode from "../screens/auth/recoverPassword/RecoverPasswordCode";
import RecoverPasswordSet from "../screens/auth/recoverPassword/RecoverPasswordSet";

const Stack = createStackNavigator();

export const AuthStackNavigation = () => {

    const { dark } = useTheme();

    useEffect(() => {
        StatusBar.setBarStyle(dark ? 'light-content' : 'dark-content', true);
    }, [dark]);

    //controla la visualizacion de la imagen de fondo en la pantalla de teams
    const [imageBackgroundVisible, setImageBackgroundVisible] = useState<boolean>(false);
    //controla la visualizacion del color de fondo del router
    const [backgroundVisible, setBackgroundVisible] = useState<boolean>(true);
    //controla l visualizacion del header de retorno en las pantallas
    const [headerBackVisible, setHeaderBackVisible] = useState<boolean>(false);
    //controla la visualizacion del stepper en las pantallas
    const [stepperVisible, setStepperVisible] = useState<boolean>(false);
    //controla el currentIndex del stepper (pantalla actual segun la posicion dentro del router)
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    //referencia de navegacion para el contenedor
    const navigationRef = createNavigationContainerRef();
    const { pTop, pBottom } = useResponsive();

    const indexesToShowReturn = useMemo(() => {
        return ["Login", "SignUp", "GeneralData", "Avatar", "Welcome", "Journey", "Hear", "Metrics", "Hands", "GreatJob", "Position", "Teams", "UltimateGoal", "LookingSkills", "TimeToTrain", "Almost", "CurrentClub", "TrainAlone", "Equipment", "RecoverPasswordEmail"];
    }, []);

    const indexesToShowStepper = useMemo(() => {
        return ["SignUp", "GeneralData", "Avatar", "Welcome", "Journey", "Hear", "Metrics", "Hands", "GreatJob", "Position", "Teams", "UltimateGoal", "LookingSkills", "TimeToTrain", "Almost", "CurrentClub", "TrainAlone", "Equipment"];
    }, []);

    const handleStateChange = (state: NavigationContainerState) => {
        setCurrentIndex(state?.index!);

        const currentRoute = state?.routes[state?.index].name as string;

        if (state?.index === 0) {
            setHeaderBackVisible(false);
            setStepperVisible(false);

        }

        if (currentRoute === "Position") {
            setImageBackgroundVisible(true);
            setBackgroundVisible(false);
        } else {
            setImageBackgroundVisible(false);
            setBackgroundVisible(true);
        }

        if (indexesToShowReturn.includes(currentRoute)) {
            setHeaderBackVisible(true);
        }

        if (indexesToShowStepper.includes(currentRoute)) {
            setStepperVisible(true);
        } else {
            setStepperVisible(false);
        }
    }

    return (
        <View style={[styles.container, {
            paddingTop: headerBackVisible ? pTop : 0,
            paddingBottom: headerBackVisible ? pBottom : 0,
            backgroundColor:
                !backgroundVisible ? 'transparent' : dark ? '#000' : '#fff',
        }]}>
            {
                imageBackgroundVisible && (
                    <ImageBackground
                        source={require('../assets/signup/bgcancha.png')}
                        // @ts-ignore
                        imageStyle={{ 
                            resizeMode: 'cover', 
                            opacity: dark ? 1 : 0.9,
                            filter: 'blur(5px)',
                        }}
                        style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, zIndex: -1 }} // Imagen siempre en el fondo
                    />
                )
            }
            {
                headerBackVisible && (
                    <HeaderReturn
                        onPress={() => {
                            navigationRef.current?.goBack();
                            setCurrentIndex((prev) => prev - 1);
                            setHeaderBackVisible(false);
                        }}
                    />
                )
            }
            {
                stepperVisible && (
                    <StepperGlobal
                        currentStep={currentIndex}
                        steps={3}
                        totalScreens={18}
                    />
                )
            }
            <NavigationContainer
                ref={navigationRef}
                onStateChange={handleStateChange}
                // theme={{
                //     dark: false,
                //     colors: {
                //         ...DefaultTheme.colors,
                //         //background: dark ? '#000' : '#fff',
                //     },
                //     fonts: {
                //         ...DefaultTheme.fonts,
                //     }
                // }}
            >
                <Stack.Navigator
                    initialRouteName="Presentation"
                    screenOptions={{
                        cardStyle: {
                            backgroundColor: dark ? '#000' : '#fff',
                            flex: 1,
                        },
                        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                        headerShown: false,
                    }}
                >
                    <Stack.Group>
                        <Stack.Screen
                            name="Presentation"
                            component={PresentationScreen}
                        />
                        <Stack.Screen
                            name="Login"
                            component={Login}
                        />
                        <Stack.Screen
                            name="GeneralData"
                            component={SetGeneralData}
                        />
                        <Stack.Screen
                            name="SignUp"
                            component={SetCredentials}
                        />
                        <Stack.Screen
                            name="Avatar"
                            component={SetAvatat}
                        />
                        <Stack.Screen
                            name="Welcome"
                            component={Welcome}
                        />
                        <Stack.Screen
                            name="Journey"
                            component={Journey}
                        />
                        <Stack.Screen
                            name="Hear"
                            component={HearAbout}
                        />
                        <Stack.Screen
                            name="Metrics"
                            component={Metrics}
                        />
                        <Stack.Screen
                            name="Hands"
                            component={StrongHand}
                        />
                        <Stack.Screen
                            name="GreatJob"
                            component={GreatJob}
                        />
                        <Stack.Screen
                            name="Position"
                            component={Position}
                            options={{
                                //se agrega esta animacion de interpolacion porque la imagen de
                                //fondo se ve rara al momento de navegar a esta pantalla con
                                // la interpolacion personalizada
                                cardStyle: {
                                    backgroundColor: 'transparent'
                                }
                            }}
                        />
                        <Stack.Screen
                            name="Teams"
                            component={FavoriteTeams}
                            options={{
                                //se agrega esta animacion de interpolacion porque la imagen de
                                //fondo se ve rara al momento de navegar a esta pantalla con
                                // la interpolacion personalizada
                                cardStyle: {
                                    backgroundColor: 'transparent'
                                },
                                cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS
                            }}
                        />
                        <Stack.Screen
                            name="UltimateGoal"
                            component={UltimateGoal}
                        />
                        <Stack.Screen
                            name="LookingSkills"
                            component={LookingSkills}
                        />
                        <Stack.Screen
                            name="TimeToTrain"
                            component={TrainingGoal}
                        />
                        <Stack.Screen
                            name="Almost"
                            component={AlmostThere}
                        />
                        <Stack.Screen
                            name="CurrentClub"
                            component={CurrentClub}
                        />
                        <Stack.Screen
                            name="TrainAlone"
                            component={IndividualTrain}
                        />
                        <Stack.Screen
                            name="Equipment"
                            component={YourEquipment}
                        />
                    </Stack.Group>
                    <Stack.Group>
                        <Stack.Screen 
                            name="RecoverPasswordEmail"
                            component={RecoverPasswordEmail}
                        />
                        <Stack.Screen
                            name="RecoverPasswordCode"
                            component={RecoverPasswordCode}
                        />
                        <Stack.Screen
                            name="RecoverPasswordSetNew"
                            component={RecoverPasswordSet}
                        />
                        <Stack.Screen
                            name="Payments"
                            component={RecoverPasswordSet}
                        />
                    </Stack.Group>

                </Stack.Navigator>
            </NavigationContainer>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})