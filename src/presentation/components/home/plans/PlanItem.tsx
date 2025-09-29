import React, { FunctionComponent } from "react";
import { DimensionValue, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { PlanItem as PlanItemType } from "../../../../infrastructure/interfaces/https/leaderboard";
import Animated, { BounceInLeft, FadeInLeft } from "react-native-reanimated";
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import { NavigationParamBase } from "../../../../infrastructure/interfaces/components/navigation/navigation";
import FastImage from "react-native-fast-image";

interface PlanItemProps {
    plan: PlanItemType;
    index: number;
    width?: DimensionValue;
    height?: DimensionValue;
    marginHorizontal?: number;
    borderRadius?: number;
}

const PlanItem: FunctionComponent<PlanItemProps> = ({ plan, index, width = 260, height = 150, borderRadius = 10, marginHorizontal = 10 }) => {

    const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
    const navigation: NavigationProp<NavigationParamBase> = useNavigation();

    return (
        <AnimatedTouchable
            style={[styles.container, {
                width: width,
                height: height,
                borderRadius: borderRadius,
                marginHorizontal: marginHorizontal,
            }]}
            onPress={() => navigation.navigate('PlanDetail', {
                planId: plan._id,
            })}
            activeOpacity={0.6}
        >
            <FastImage
                style={styles.containerImageBackground}
                source={{ uri: plan.cover }}
                resizeMode="cover"
            >
                <View style={[StyleSheet.absoluteFillObject, styles.containerFillCard]}>
                    {
                        !plan.freeContent && (
                            <Image
                                source={require('../../../assets/icons/candado.png')}
                                style={{ width: 20, height: 20, position: 'absolute', top: 5, right: 5 }}
                            />
                        )
                    }
                    <View style={styles.containerTitleCard}>
                        <Text style={styles.titleCard} ellipsizeMode="tail" numberOfLines={2}>
                            {plan.title}
                        </Text>
                    </View>
                    <View style={styles.containerInfoCard}>
                        <Text style={styles.planDescription} ellipsizeMode="tail" numberOfLines={1}>
                            {plan.videos} videos
                        </Text>
                        <Text style={styles.planDescription} ellipsizeMode="tail" numberOfLines={1}>
                            {
                                plan.difficulty && 'Difficulty: ' + plan.difficulty
                            }
                        </Text>
                    </View>
                </View>
            </FastImage>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        shadowOffset: { width: 1, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 5,
    },
    containerImageBackground: {
        flex: 1,
        overflow: 'hidden',
        borderRadius: 10
    },
    containerFillCard: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 10,
    },
    containerTitleCard: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleCard: {
        color: 'white',
        fontSize: 30,
        fontFamily: 'BarlowCondensed-Bold',
    },
    planDescription: {
        color: 'white',
        fontSize: 13,
        fontFamily: 'BarlowCondensed-Medium',
    },
    containerInfoCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'white',
        padding: 10,
    },
});

export default PlanItem;
