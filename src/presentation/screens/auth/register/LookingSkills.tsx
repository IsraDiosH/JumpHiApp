import { useNavigation } from "@react-navigation/native";
import React, { FunctionComponent, useEffect, useRef } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import useAuthStore from "../../../store/useAuth";
import Animated, { FadeInLeft } from "react-native-reanimated";
import TitleCreator from "../../../components/global/TitleCreator";
import ButtonLinear from "../../../components/global/ButtonLinear";

export interface Skill {
    id: number;
    skill: string;
}

const BetterSkillsItems: Skill[] = [
    {
        id: 1,
        skill: 'Dribbling',
    },
    {
        id: 2,
        skill: 'Shooting',
    },
    {
        id: 3,
        skill: 'Jump Higher',
    },
    {
        id: 4,
        skill: 'Attacking',
    },
    {
        id: 5,
        skill: 'Get Stronger',
    },
    {
        id: 6,
        skill: 'Get Quicker',
    },
    {
        id: 7,
        skill: 'Defense',
    },
    {
        id: 8,
        skill: 'Basketball IQ',
    },
    {
        id: 9,
        skill: 'Mental Strength',
    },
    {
        id: 10,
        skill: 'Rebounding',
    },
    {
        id: 11,
        skill: 'Lay-ups',
    },
    {
        id: 12,
        skill: 'Footwork',
    },
    {
        id: 13,
        skill: 'Passing',
    },
    {
        id: 14,
        skill: 'Stretching',
    },
];

const LookingSkills: FunctionComponent = () => {

    const isMounted = useRef(false);
    //const { skills } = useSelector((state: AppState) => state.registerUser);
    //const dispatch = useDispatch();
    const skills = useAuthStore(state => state.register?.skills);
    const setRegisterData = useAuthStore(state => state.setRegisterState);
    const navigation = useNavigation();
    const { isTablet, pBottom } = useResponsive();
    const theme = useTheme();

    useEffect(() => {
        const timer = setTimeout(() => {
            isMounted.current = true
        }, 50)

        return () => clearTimeout(timer);
    }, []);

    const handleSetSkills = (skill: string) => {
        if (skills!.includes(skill)) {
            setRegisterData({
                skills: skills!.filter(item => item !== skill)
            });
        } else {
            setRegisterData({
                skills: [...skills!, skill]
            })
        }
    }

    const handleNavigation = () => {
        if (!skills!.length) return Alert.alert('Please select at least one skill to continue');
        navigation.navigate('TimeToTrain' as never);
    }

    const TouchableAnimated = Animated.createAnimatedComponent(TouchableOpacity);

    return (
        <View style={styles.container}>
            <TitleCreator
                title="What skills are you looking to get better at?"
                pHorizontal={isTablet ? 50 : 30}
            />
            <ScrollView contentContainerStyle={styles.content}>
                {
                    BetterSkillsItems.map((item, index) => (
                        <TouchableAnimated
                            entering={isMounted.current ? undefined : FadeInLeft.delay(120 * index)}
                            key={index}
                            onPress={() => handleSetSkills(item.skill)}
                            style={{
                                width: isTablet ? '30%' : '40%',
                                height: isTablet ? 80 : 50,
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: skills!.includes(item.skill) ? '#F36E46' :
                                    theme.dark ? '#000' : '#fff',
                                borderWidth: 1,
                                borderRadius: 7,
                                borderColor: '#FF563D',
                            }}>
                            <Text style={{
                                color: skills!.includes(item.skill) ? '#fff' :
                                    theme.dark ? '#fff' : '#000',
                                fontSize: isTablet ? 35 : 20,
                                fontFamily: 'BarlowCondensed-Regular',
                            }}>
                                {item.skill}
                            </Text>
                        </TouchableAnimated>
                    ))
                }
            </ScrollView>
            <View style={styles.containerButton}>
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
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 9,
        gap: 10,
        paddingTop: 30,
        flexWrap: 'wrap',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    containerButton: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
});

export default LookingSkills;
