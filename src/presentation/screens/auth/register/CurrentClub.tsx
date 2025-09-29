import { useNavigation } from "@react-navigation/native";
import React, { FunctionComponent, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import useAuthStore from "../../../store/useAuth";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TitleCreator from "../../../components/global/TitleCreator";
import { ScrollView } from "react-native-gesture-handler";
import InputGlobal from "../../../components/global/InputGlobal";
import ButtonLinear from "../../../components/global/ButtonLinear";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import WeekItem from "./WeekItem";


export const weekDays = [
    {
        id: 1,
        label: 'Monday',
        value: 1,
    },
    {
        id: 2,
        label: 'Tuesday',
        value: 2,
    },
    {
        id: 3,
        label: 'Wednesday',
        value: 3,
    },
    {
        id: 4,
        label: 'Thursday',
        value: 4,
    },
    {
        id: 5,
        label: 'Friday',
        value: 5,
    },
    {
        id: 6,
        label: 'Saturday',
        value: 6,
    },
    {
        id: 7,
        label: 'Sunday',
        value: 7,
    }
]

const CurrentClub: FunctionComponent = () => {

    const navigation = useNavigation();
    const [activeClub, setActiveClub] = useState<boolean>(false);
    const [activeHighSchool, setActiveHighSchool] = useState<boolean>(false);
    const theme = useTheme();
    const { isTablet } = useResponsive();

    const trainInTeamDays = useAuthStore(state => state.register.trainInTeamDays);
    const playIn = useAuthStore(state => state.register.playIn);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const handleSelectWhereTrain = (type: string, value: boolean) => {

        if (type === 'CLUB') {
            setActiveClub(value);
            if (!value) {
                setRegisterData({ playIn: { club: null, school: playIn?.school || null } })
            }
        }

        if (type === 'HIGH') {
            setActiveHighSchool(value);
            if (!value) {
                setRegisterData({ playIn: { club: playIn?.club || null, school: null } });
            }
        }
    }

    const handleSelectDaysAlone = (day: number) => {

        const dayExist = trainInTeamDays!.find((item) => item === day);

        if (dayExist) {
            const newDays = trainInTeamDays!.filter((item) => item !== day);
            setRegisterData({ trainInTeamDays: newDays });
            return;
        }

        const newDays = [...trainInTeamDays!, day].sort((a, b) => a - b);

        setRegisterData({ trainInTeamDays: newDays });

    }

    const handleNavigation = () => {
        // if (playIn?.club === '' || playIn?.school === '') {
        //     Alert.alert('Please complete the information');
        //     return;
        // }

        if (!trainInTeamDays || trainInTeamDays.length === 0) {
            Alert.alert('Please select at least one day');
            return;
        }

        navigation.navigate('TrainAlone' as never);
    }


    return (
        <KeyboardAwareScrollView contentContainerStyle={styles.container}>
            <TitleCreator
                title="Are you currently playing for a Club or High School?"
            />
            <ScrollView style={styles.content}>
                <Animated.View
                    entering={FadeIn.delay(100).duration(500)}
                    style={{
                        flex: 1,
                        paddingHorizontal: isTablet ? 40 : 20,
                        paddingVertical: isTablet ? 20 : 10,
                        gap: isTablet ? 20 : 10,
                    }}>
                    <BouncyCheckbox
                        text="Yes, Club"
                        fillColor="#F36E46"
                        unFillColor={theme.dark ? '#000' : '#fff'}
                        innerIconStyle={{ borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 }}
                        iconStyle={{ borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 }}
                        textStyle={[styles.textStyleList, {
                            color: theme.dark ? '#fff' : '#545454',
                            fontSize: isTablet ? 40 : 18,
                        }]}
                        onPress={(active: boolean) => handleSelectWhereTrain('CLUB', active)}
                    />
                    <BouncyCheckbox
                        text="Yes, High School"
                        fillColor="#F36E46"
                        unFillColor={theme.dark ? '#000' : '#fff'}
                        innerIconStyle={{ borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 }}
                        iconStyle={{ borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 }}
                        textStyle={[styles.textStyleList, {
                            color: theme.dark ? '#fff' : '#545454',
                            fontSize: isTablet ? 40 : 18,
                        }]}
                        onPress={(active: boolean) => handleSelectWhereTrain('HIGH', active)}
                    />
                </Animated.View>
                <Animated.View
                    entering={FadeIn.delay(200).duration(500)}
                    style={{
                        flex: 1,
                        gap: isTablet ? 20 : 10,
                        alignItems: 'center',
                        paddingHorizontal: isTablet ? 40 : 20,
                    }}>
                    {
                        activeClub && (
                            <InputGlobal
                                placeholder="Club Name"
                                width={isTablet ? '70%' : '100%'}
                                height={isTablet ? 80 : 50}
                                textSize={isTablet ? 30 : 18}
                                radius={7}
                                onChangeText={(text: string) => setRegisterData({
                                    playIn: {
                                        school: playIn?.school || null,
                                        club: text
                                    }
                                })
                                }
                            />
                        )
                    }
                    {
                        activeHighSchool && (
                            <InputGlobal
                                placeholder="High School Name"
                                width={isTablet ? '70%' : '100%'}
                                height={isTablet ? 80 : 50}
                                textSize={isTablet ? 30 : 18}
                                radius={7}
                                onChangeText={(text: string) => setRegisterData({
                                    playIn: {
                                        school: text,
                                        club: playIn?.club || null
                                    }
                                })
                                }
                            />
                        )
                    }
                    {/* {
                        inputs.map((input, index) => {

                            if (input.identifier === 'Yes, Club') return 

                            return (
                                <InputGlobal
                                    key={index}
                                    placeholder={input.placeholder}
                                    width={input.width}
                                    height={input.height}
                                    textSize={input.textSize}
                                    radius={input.radius}
                                    onChangeText={input.onChangeText}
                                />
                            )
                        })
                    } */}
                </Animated.View>
                <Text style={{
                    color: theme.dark ? '#fff' : '#545454',
                    textAlign: 'center',
                    marginTop: isTablet ? 20 : 10,
                    fontSize: isTablet ? 40 : 20,
                    fontFamily: 'BarlowCondensed-Regular',
                    padding: 10
                }}>
                    What are your usual days for team practices and games?
                </Text>
                <View style={{
                    flex: 1,
                    paddingVertical: isTablet ? 20 : 10,
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                }}>
                    {
                        weekDays.map((item, index) => (
                            <WeekItem
                                key={index}
                                onPress={() => handleSelectDaysAlone(item.value)}
                                dayExist={trainInTeamDays?.includes(item.value)!}
                                item={item}
                            />
                        ))
                    }
                </View>
            </ScrollView>
            <View style={styles.nextStepContainer}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={handleNavigation}
                />
            </View>
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 8,
    },
    nextStepContainer: {
        flexGrow: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    listComponent: {
        flex: 1,
        flexDirection: 'column',
    },
    textStyleList: {
        fontFamily: 'BarlowCondensed-Regular',
        textDecorationLine: 'none',
    }
});

export default CurrentClub;
