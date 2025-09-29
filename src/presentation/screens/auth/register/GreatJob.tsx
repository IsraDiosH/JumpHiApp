import React, { FunctionComponent } from "react";
import { Image, StyleSheet, View } from "react-native";
import useResponsive from "../../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../hooks/useTheme";
import Animated, { FadeIn, FadeInRight } from "react-native-reanimated";
import ButtonLinear from "../../../components/global/ButtonLinear";

const GreatJob: FunctionComponent = () => {

    const { isTablet, pTop, pBottom } = useResponsive();
    const navigation = useNavigation();
    const theme = useTheme();

    const AnimatedImage = Animated.createAnimatedComponent(Image);

    return (
        <View style={[styles.container, { backgroundColor: theme.dark ? '#000' : '#fff', }]}>
            <View style={styles.infoContainer}>
                <AnimatedImage
                    entering={FadeIn.duration(500).delay(100)}
                    source={require('../../../assets/signup/orangeman.png')}
                    style={{
                        width: isTablet ? 400 : 200,
                        height: isTablet ? 400 : 200,
                        borderRadius: 1000,
                    }}
                />
                <Animated.Text
                    entering={FadeIn.duration(500).delay(100)}
                    style={[styles.title, {
                        fontSize: isTablet ? 60 : 33,
                        color: theme.theme?.text,
                    }]}>
                    Great Job!
                </Animated.Text>
                <Animated.Text
                    entering={FadeInRight.duration(500).delay(100)}
                    style={[styles.description, {
                        fontSize: isTablet ? 40 : 20,
                        maxWidth: isTablet ? 600 : 300,
                        color: theme.theme?.text,
                    }]}>
                    You’re making excellent progress towards
                    creating your perfect training program
                </Animated.Text>
            </View>
            <View
                style={styles.nextStepContainer}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={() => navigation.navigate('Position' as never)}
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
})

export default GreatJob;
