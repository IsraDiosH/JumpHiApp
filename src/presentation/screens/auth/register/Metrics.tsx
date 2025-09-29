import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import type { MetricsInputType, metricSystem } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeIn } from "react-native-reanimated";
import ButtonLinear from "../../../components/global/ButtonLinear";
import MetricsInput from "../../../components/auth/MetricsInput";
import useAuthStore from "../../../store/useAuth";
import { useTheme } from "../../../hooks/useTheme";

const Metrics: FunctionComponent = () => {

    const MountedComponent = useRef(false);
    const [metricSystem, setMetricSystem] = useState<metricSystem>('imperial');
    const { isTablet, pTop, pBottom } = useResponsive();
    const theme = useTheme();
    const navigation = useNavigation();
    const metrics = useAuthStore(state => state.register?.metrics);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const Inputs: MetricsInputType[] = [
        {
            placeholder: 'Pounds',
            indicator: 'lb',
            keyboardType: "numeric",
            onChangeText: (value: string) => {
                setRegisterData({
                    metrics: {
                        ...metrics,
                        cm: 0,
                        kg: 0,
                        lb: parseFloat(value) || 0,
                        ms: metricSystem
                    }
                })
            }
        },
        {
            placeholder: 'Feet',
            indicator: 'ft',
            keyboardType: "numeric",
            onChangeText: (value: string) => {
                setRegisterData({
                    metrics: {
                        ...metrics,
                        cm: 0,
                        kg: 0,
                        ft: parseFloat(value) || 0,
                        ms: metricSystem
                    }
                })
            }
        },
        {
            placeholder: 'Inches',
            indicator: 'in',
            keyboardType: "numeric",
            onChangeText: (value: string) => {
                setRegisterData({
                    metrics: {
                        ...metrics,
                        cm: 0,
                        kg: 0,
                        in: parseFloat(value) || 0,
                        ms: metricSystem
                    }
                })
            }
        },
        {
            placeholder: 'Centimeters',
            indicator: 'cm',
            keyboardType: "numeric",
            onChangeText: (value: string) => {
                setRegisterData({
                    metrics: {
                        ...metrics,
                        cm: parseFloat(value) || 0,
                        lb: 0,
                        ft: 0,
                        in: 0,
                        ms: metricSystem
                    }
                })
            }
        },
        {
            placeholder: 'Kilograms',
            indicator: 'kg',
            keyboardType: "numeric",
            onChangeText: (value: string) => {
                setRegisterData({
                    metrics: {
                        ...metrics,
                        kg: parseFloat(value) || 0,
                        lb: 0,
                        ft: 0,
                        in: 0,
                        ms: metricSystem
                    }
                })
            }
        },
    ]

    useEffect(() => {
        const timeout = setTimeout(() => {
            MountedComponent.current = true;
        }, 100);
        return () => clearTimeout(timeout);
    }, []);

    const handleNavigation = () => {
        if (metricSystem === 'imperial') {
            if (metrics?.lb! <= 0 || metrics?.ft! <= 0 || metrics?.in! < 0) {
                Alert.alert('Please complete your metrics');
                return;
            }
        }

        if (metricSystem === 'metric') {
            console.log(metrics);
            if (metrics?.kg! <= 0 || metrics?.cm! < 0) {
                Alert.alert('Please complete your metrics');
                return;
            }
        }
        navigation.navigate('Hands' as never);
    }

    return (
        <KeyboardAwareScrollView contentContainerStyle={styles.container}>
            <TitleCreator
                title="Your metrics"
                subtitle="What is your current weight and height?"
            />
            <View style={styles.containerMetrics} removeClippedSubviews>
                <Animated.Text
                    entering={FadeIn.duration(1000).delay(100)}
                    style={[styles.disclaimer, {
                        fontSize: isTablet ? 25 : 15,
                        maxWidth: isTablet ? 750 : 400,
                        color: theme.theme?.text,
                        alignSelf: 'center',
                    }]}>
                    This will help us personalize your experience
                </Animated.Text>
                {
                    metricSystem === 'imperial' &&
                    <MetricsInput
                        mountedRef={MountedComponent}
                        setMetricSystem={() => setMetricSystem(metricSystem === 'imperial' ? 'metric' : 'imperial')}
                        {...Inputs[0]}
                        width={isTablet ? '80%' : '80%'}
                        indicatorWidth={isTablet ? '18%' : '18%'}
                        widthContainer={'100%'}
                        indexAnimationMultiplier={1}
                        handleDone={handleNavigation}
                    />
                }
                {
                    metricSystem === 'metric' &&
                    <MetricsInput
                        mountedRef={MountedComponent}
                        setMetricSystem={() => setMetricSystem(metricSystem === 'metric' ? 'imperial' : 'metric')}
                        {...Inputs[4]}
                        width={isTablet ? '80%' : '80%'}
                        indicatorWidth={isTablet ? '18%' : '18%'}
                        widthContainer={'100%'}
                        indexAnimationMultiplier={1}
                        handleDone={handleNavigation}
                    />
                }
                {
                    metricSystem === 'imperial' ? (
                        <View style={{ flexDirection: 'row' }}>
                            <MetricsInput
                                mountedRef={MountedComponent}
                                setMetricSystem={() => setMetricSystem(metricSystem === 'imperial' ? 'metric' : 'imperial')}
                                {...Inputs[1]}
                                width={isTablet ? '50%' : '60%'}
                                widthContainer={isTablet ? '50%' : '50%'}
                                indicatorWidth={isTablet ? '18%' : '40%'}
                                indexAnimationMultiplier={2}
                                handleDone={handleNavigation}
                            />
                            <MetricsInput
                                mountedRef={MountedComponent}
                                setMetricSystem={() => setMetricSystem(metricSystem === 'imperial' ? 'metric' : 'imperial')}
                                {...Inputs[2]}
                                width={isTablet ? '50%' : '60%'}
                                widthContainer={isTablet ? '50%' : '50%'}
                                indicatorWidth={isTablet ? '18%' : '40%'}
                                indexAnimationMultiplier={3}
                                handleDone={handleNavigation}
                            />

                        </View>
                    ) : (
                        <MetricsInput
                            mountedRef={MountedComponent}
                            setMetricSystem={() => setMetricSystem(metricSystem === 'metric' ? 'imperial' : 'metric')}
                            {...Inputs[3]}
                            width={isTablet ? '80%' : '80%'}
                            indicatorWidth={isTablet ? '18%' : '18%'}
                            widthContainer={'100%'}
                            indexAnimationMultiplier={2}
                            handleDone={handleNavigation}
                        />
                    )
                }
                <Animated.Text
                    entering={FadeIn.duration(1000).delay(100)}
                    style={[styles.disclaimer, {
                        fontSize: isTablet ? 25 : 15,
                        maxWidth: isTablet ? 450 : 350,
                        color: theme.dark ? '#fff' : '#545454',
                        textAlign: 'center',
                        alignSelf: 'center',
                    }]}>
                    Do you use the {metricSystem} system?, Click on the indicator to change it
                </Animated.Text>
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
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerMetrics: {
        flex: 9,
        gap: 20,
    },
    containerButton: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    disclaimer: {
        fontFamily: 'BarlowCondensed-Light',
        color: '#545454',
    },
});

export default Metrics;
