import React, { FunctionComponent, useEffect, useRef } from "react";
import { TouchableOpacity, Text } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import { WeekItemProps } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";

const WeekItem: FunctionComponent<WeekItemProps> = ({ onPress, item, dayExist }) => {

    const AnimationRed = useRef(false);

    const AnimatedButton = Animated.createAnimatedComponent(TouchableOpacity);
    const { isTablet } = useResponsive();
    const theme = useTheme();

    useEffect(() => {
        const mountedControl = setTimeout(() => {
            AnimationRed.current = true;
        }, 100)
        return () => clearTimeout(mountedControl);
    }, [])

    return (
        <AnimatedButton
            entering={
                AnimationRed.current ? undefined :
                    FadeInLeft.delay(100 * item.id).duration(100)
            }
            onPress={onPress}
            style={{
                width: isTablet ? 100 : 50,
                height: isTablet ? 130 : 80,
                borderRadius: 7,
                borderWidth: 1,
                borderColor: '#F06F49',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: dayExist ?
                    '#F06F49' : theme.dark ? '#000' : '#FFF'
            }}>
            <Text style={{
                color: dayExist ?
                    '#fff' : theme.dark ? '#FFF' : '#545454',
                fontSize: isTablet ? 40 : 20,
                fontFamily: 'BarlowCondensed-Regular'
            }}>
                {item.label.charAt(0)}
            </Text>
        </AnimatedButton>
    )
}

export default WeekItem;
