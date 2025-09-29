import React, { FunctionComponent } from "react";
import { Image, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInLeft, FadeInRight } from "react-native-reanimated";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { useTheme } from "../../../hooks/useTheme";

const Welcome: FunctionComponent = () => {

    const navigation = useNavigation();
    const { isTablet } = useResponsive();
    const theme = useTheme();

    const FastImageAnimated = Animated.createAnimatedComponent(Image);

    return (
        <View style={styles.container}>
            <View style={styles.infoContainer}>
                <FastImageAnimated
                    entering={FadeInRight.duration(500).delay(100)}
                    source={require('../../../assets/signup/jordanstepone.png')}
                    style={{
                        width: isTablet ? 400 : 200,
                        height: isTablet ? 400 : 200,
                    }}
                />
                <Animated.Text
                    entering={FadeInRight.duration(500).delay(100)}
                    style={[styles.title, {
                        fontSize: isTablet ? 60 : 33,
                        color: theme.theme?.text,
                    }]}>
                    Welcome to JumpHi
                </Animated.Text>
                <Animated.Text
                    entering={FadeInLeft.duration(500).delay(100)}
                    style={[styles.description, {
                        fontSize: isTablet ? 40 : 20,
                        maxWidth: isTablet ? 600 : 300,
                        color: theme.theme?.text,
                    }]}>
                    We’re here to help you reach your goals.
                    Let’s create a training program that will improve your skills and get you ahead of the competition!
                </Animated.Text>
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
                    onPress={() => navigation.navigate('Journey' as never)}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    infoContainer: {
        flex: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontFamily: 'BarlowCondensed-Medium',
        textAlign: 'center',
        marginVertical: 16,
    },
    description: {
        fontFamily: 'BarlowCondensed-Regular',
        textAlign: 'center',
    },
    nextStepContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default Welcome;
