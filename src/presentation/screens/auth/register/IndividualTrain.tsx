import React, { FunctionComponent, useRef, useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import TitleCreator from "../../../components/global/TitleCreator";
import WeekItem from "./WeekItem";
import ButtonLinear from "../../../components/global/ButtonLinear";
import Animated from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import useAuthStore from "../../../store/useAuth";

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

const IndividualTrain: FunctionComponent = () => {

    const navegation = useNavigation();
    const theme = useTheme();
    const { isTablet } = useResponsive();
    const trainAloneDays = useAuthStore(state => state.register.trainAloneDays);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const handleSetDays = (selectedDay: number) => {

        const dayExist = trainAloneDays!.find(day => day === selectedDay);
        if (dayExist) {
            const newDays = trainAloneDays!.filter(item => item !== selectedDay);
            setRegisterData({ trainAloneDays: newDays });
            return;
        }

        const newDays = [...trainAloneDays!, selectedDay].sort((a, b) => a - b);

        setRegisterData({ trainAloneDays: newDays });
    }

    const handleNavigate = () => {
        if (!trainAloneDays || trainAloneDays.length === 0) {
            Alert.alert('Please select at least one day');
            return;
        }
        navegation.navigate('Equipment' as never);
    }


    return (
        <View style={[styles.container, { backgroundColor: theme.dark ? '#000' : '#fff', }]}>
            <TitleCreator title="How often would you like to train individually each week?" />
            <View style={[styles.content, {
                paddingTop: isTablet ? 80 : 40,
            }]}>
                {
                    weekDays.map((item, index) => (
                        <WeekItem
                            key={index}
                            onPress={() => handleSetDays(item.value)}
                            dayExist={trainAloneDays!.includes(item.value)}
                            item={item}
                        />
                    ))
                }
            </View>
            <View style={styles.buttonContainer}>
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
    },
    title: {
        fontSize: 30,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    buttonContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
});

export default IndividualTrain;
