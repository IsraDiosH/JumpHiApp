import React, { FunctionComponent } from "react";
import { Image, StyleSheet, View, Text, TouchableOpacity, Alert } from "react-native";
import type { VideoHome } from "../../../infrastructure/interfaces/https/user";
import { useTheme } from "../../hooks/useTheme";
import Animated, { Easing, FadeInLeft } from "react-native-reanimated";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";
import FastImage from "react-native-fast-image";

interface ReelItemProps {
    item: VideoHome;
    index: number;
}

const ReelItem: FunctionComponent<ReelItemProps> = ({ item, index }) => {

    const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

    const { theme } = useTheme();

    const navigation = useNavigation<NavigationProp<NavigationParamBase, 'PlanDetail'>>();

    const handleGoToPlan = () => {
        navigation.navigate('PlanDetail', {
            planId: item.plan,
            idVideoToPlay: item._id
        });
    }

    return (
        <AnimatedTouchable
            entering={FadeInLeft.delay(index * 100)}
            onPress={handleGoToPlan}
            activeOpacity={0.5}
            style={[styles.container, { shadowColor: theme.text, backgroundColor: theme.backgroundSecondary }]}
        >
            <FastImage
                source={{ uri: item.home_thumb }}
                style={[{ borderColor: theme.text }, styles.imageStyle]}
                resizeMode="cover"
            />
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text ellipsizeMode="head" numberOfLines={2} style={[{ color: theme.text }, styles.titleStyle]}>
                    {item.title}
                </Text>
            </View>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 190,
        height: 250,
        borderRadius: 7,
        shadowOffset: { width: 1, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 2,
        elevation: 5,
    },
    imageStyle: {
        width: '100%',
        height: '80%',
        borderRadius: 7,
    },
    titleStyle: {
        fontSize: 16,
        textAlign: 'center',
        fontFamily: 'BarlowCondensed-Regular'
    }
});

export default ReelItem;
