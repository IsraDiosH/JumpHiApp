import React, { FunctionComponent, useEffect } from "react";
import LinearGradient from "react-native-linear-gradient";
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import type { AnimatedProgressBarProps } from "../../../infrastructure/interfaces/components/global/AnimatedProgressBar";

const AnimatedProgressBar: FunctionComponent<AnimatedProgressBarProps> = ({
    progressExpect,
    width = '100%',
    height = 5,
    colorsProgress = ['#fff', '#3b5998', '#192f6a'],
    backgroundColor = 'rgba(0,0,0,0.1)',
    animationDelay = 1000,
    spring = true,
}): React.JSX.Element => {

    progressExpect = progressExpect > 100 ? 100 : progressExpect;
    const progress = useSharedValue(0);
    const LinearAnimated = Animated.createAnimatedComponent(LinearGradient);

    useEffect(() => {
        setTimeout(() => {
            if (spring) {
                progress.value = withSpring(progressExpect, {
                    mass: 1,
                    damping: 10,
                    stiffness: 25,
                    overshootClamping: false,
                    restDisplacementThreshold: 0.01,
                    restSpeedThreshold: 2,
                });
            } else {
                progress.value = withTiming(progressExpect, {
                    duration: 300,
                    easing: Easing.inOut(Easing.quad),
                });
            }
        }, animationDelay);
    }, [progressExpect, spring, animationDelay]);

    const styleExpandBar = useAnimatedStyle(() => {
        return {
            width: `${progress.value}%`,
        };
    });

    return (
        <Animated.View
            style={{
                width: width,
                height: height,
                backgroundColor: backgroundColor,
                borderRadius: 5,
            }}
        >
            <LinearAnimated
                colors={colorsProgress}
                start={{ x: 0, y: 0 }}
                end={{ x: 2, y: 0 }}
                style={[{
                    height: height,
                    borderRadius: 5,
                    zIndex: 1,
                }, styleExpandBar]}
            />
        </Animated.View>
    );
};

export default AnimatedProgressBar;
