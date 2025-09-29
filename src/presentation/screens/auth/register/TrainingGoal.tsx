import React, { FunctionComponent, memo, useEffect, useRef } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TitleCreator from "../../../components/global/TitleCreator";
import ButtonLinear from "../../../components/global/ButtonLinear";
import Animated, { FadeInLeft } from "react-native-reanimated";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../hooks/useTheme";
import useAuthStore from "../../../store/useAuth";
import { TrainTimeType } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";


const TrainingGoal: FunctionComponent = () => {

    const AnimationRef = useRef(false);
    const AnimatedButton = Animated.createAnimatedComponent(TouchableOpacity);
    const { isTablet, pTop, pBottom } = useResponsive();
    const navigation = useNavigation();
    const theme = useTheme();

    const trainTime = useAuthStore(state => state.register.trainTime);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const trainTimeStats: TrainTimeType[] = [
        { id: 1, time: '15 min/day', value: 15, title: 'Amateur' },
        { id: 2, time: '30 min/day', value: 20, title: 'Rookie' },
        { id: 3, time: '45 min/day', value: 45, title: 'Club' },
        { id: 4, time: '60 min/day', value: 60, title: 'Semi Pro' },
        { id: 5, time: '95 min/day', value: 95, title: 'Pro' },
        { id: 6, time: '120 min/day', value: 120, title: 'All-Star' }
    ]

    useEffect(() => {
        const time = setTimeout(() => {
            AnimationRef.current = true;
        }, 100)

        return () => clearTimeout(time);
    }, []);

    const handleSelectTime = (time: TrainTimeType) => {
        if (trainTime === time.value) {
            setRegisterData({ trainTime: 0 })
        } else {
            setRegisterData({ trainTime: time.value });
        }
    }

    const handleNavigate = () => {
        console.log(trainTime);
        if (!trainTime) {
            Alert.alert('Please select your training time');
            return;
        }
        navigation.navigate('Almost' as never);
    }

    const ItemTime: FunctionComponent<any> = memo(({ onPress, item }) => (
        <AnimatedButton
            entering={
                AnimationRef.current ? undefined :
                FadeInLeft.delay(100 * item.id).duration(500)
            }
            onPress={onPress}
            style={{
                width: isTablet ? 300 : 100,
                height: isTablet ? 300 : 100,
                borderRadius: 7,
                borderWidth: 1,
                borderColor: trainTime === item.value ? '#F06F49' : '#545454',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: trainTime === item.value ?
                    '#F06F49' : 'transparent'
            }}>
            <Text style={{
                color: trainTime === item.value ?
                    '#fff' : theme.dark ? '#FFF' : '#545454',
                fontSize: isTablet ? 35 : 20,
                fontFamily: 'BarlowCondensed-SemiBold'
            }}>
                {item.title}
            </Text>
            <Text style={{
                color: trainTime === item.value ?
                    '#fff' : theme.dark ? '#FFF' : '#545454',
                fontSize: isTablet ? 35 : 20,
                fontFamily: 'BarlowCondensed-Light'
            }}>
                {item.time}
            </Text>
        </AnimatedButton>
    ), (prev, next) => prev.item.time === next.item.time);

    return (
        <View style={styles.container}>
            <TitleCreator title="Pick your training goal" />
            <View style={[styles.containerContent, {
                gap: isTablet ? 20 : 10,
                marginTop: isTablet ? 40 : 20,
            }]}>
                {
                    trainTimeStats.map((item, index) =>
                        <ItemTime
                            key={index}
                            onPress={() => handleSelectTime(item)}
                            item={item}
                        />
                    )
                }
            </View>
            <View style={styles.nextStepContainer}>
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
    nextStepContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerContent: {
        flex: 9,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly'
    }
});

export default TrainingGoal;
