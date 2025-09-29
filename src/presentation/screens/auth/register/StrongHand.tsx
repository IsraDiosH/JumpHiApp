import React, { FunctionComponent, useEffect, useMemo, useRef } from "react";
import { StyleSheet, TouchableOpacity, View, Text, Alert } from "react-native";
import ButtonLinear from "../../../components/global/ButtonLinear";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeInLeft } from "react-native-reanimated";
import { useTheme } from "../../../hooks/useTheme";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";

const StrongHand: FunctionComponent = () => {

    const hardHand = useAuthStore(state => state.register?.hardHand);
    const setHardHand = useAuthStore(state => state.setRegisterState);
    const theme = useTheme();
    const { isTablet } = useResponsive();
    const navigation = useNavigation();
    const mountedAnimation = useRef(false);

    const TouchableAnimated = Animated.createAnimatedComponent(TouchableOpacity);

    const itemsCircles = useMemo(() => {
        return [
            {
                id: 1,
                title: 'Left hand',
            },
            {
                id: 2,
                title: 'Both hands',
            },
            {
                id: 3,
                title: 'Right hand',
            }
        ]
    }, []);

    useEffect(() => {
        const mountedControl = setTimeout(() => {
            console.log('mountedControl');
            mountedAnimation.current = true;
        }, 100)

        return () => clearTimeout(mountedControl);
    }, []);

    const handleSelectHand = (hand: string) => {
        setHardHand({
            hardHand: hardHand === hand ? '' : hand
        });
    }

    const handleNavigation = () => {
        if (!hardHand) {
            Alert.alert('Error', 'Please select a hand');
            return;
        }
        navigation.navigate('GreatJob' as never);
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.dark ? '#000' : '#fff', }]}>
            <TitleCreator
                title="Your strong hand"
                subtitle="What hand do you use most often?"
            />
            <View style={styles.containerContenr}>
                <View style={styles.containerCircles}>
                    {
                        itemsCircles.map((item, index) => (
                            <TouchableAnimated
                                entering={
                                    !mountedAnimation.current ?
                                        FadeInLeft.duration(500).delay(100 * index) : undefined
                                }
                                key={index}
                                onPress={() => handleSelectHand(item.title)}
                                style={[styles.circle, {
                                    width: isTablet ? 150 : 100,
                                    height: isTablet ? 150 : 100,
                                    borderColor:
                                        hardHand === item.title ?
                                            '#F36E46' :
                                            theme.dark ? '#fff' : '#545454',
                                    backgroundColor:
                                        hardHand === item.title ?
                                            '#F36E46' :
                                            theme.dark ? '#000' : '#fff',
                                }]}
                            >
                                <Text style={[styles.textCircle, {
                                    color: hardHand === item.title ? '#fff' : theme.dark ? '#fff' : '#545454',
                                    fontSize: isTablet ? 30 : 18,
                                }]}>
                                    {item.title}
                                </Text>
                            </TouchableAnimated>
                        ))
                    }
                </View>
                <Text style={[styles.disclaimer, {
                    fontSize: isTablet ? 25 : 15,
                    maxWidth: isTablet ? 750 : 400,
                    color: theme.dark ? '#fff' : '#545454',
                    alignSelf: 'center',
                }]}>
                    This will help us personalize your experience
                </Text>
            </View>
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
    containerContenr: {
        flex: 9,
    },
    containerCircles: {
        paddingVertical: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        height: 'auto',
    },
    circle: {
        borderRadius: 1000,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disclaimer: {
        fontFamily: 'BarlowCondensed-Light',
        color: '#545454',
    },
    textCircle: {
        fontFamily: 'BarlowCondensed-Regular',
    }
});

export default StrongHand;
