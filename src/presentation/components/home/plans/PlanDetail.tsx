import React, { FunctionComponent } from "react";
import { StyleSheet, Text, View } from "react-native";
import FastImage from "react-native-fast-image";
import Animated, { BounceInUp, FadeInUp } from "react-native-reanimated";
import CardKnownPlan from "./CardKnownPlan";
import { PlanItem } from "../../../../infrastructure/interfaces/https/leaderboard";
import { useTheme } from "../../../hooks/useTheme";
import { Plan } from "../../../../infrastructure/interfaces/https/user";

interface PlanDetailProps extends Plan { }

const PlanDetail: FunctionComponent<PlanDetailProps> = (plan) => {

    const { theme } = useTheme();

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <Animated.View
                style={styles.containerImage}
                entering={FadeInUp.duration(200)}
            >
                <FastImage
                    source={{ uri: plan?.thumbnail_gif }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                />
            </Animated.View>

            <View style={styles.containerData}>
                <View style={{ borderBottomColor: theme.primary, borderBottomWidth: 1, gap: 10, paddingBottom: 10 }}>
                    <Text style={[styles.title, { color: theme.textSecondary }]}>
                        {plan?.title.toUpperCase()}
                    </Text>
                    <Text style={[styles.description, { color: theme.textSecondary }]}>
                        {plan?.description}
                    </Text>
                </View>
                <View style={{ paddingVertical: 10 }}>
                    <CardKnownPlan
                        difficulty={plan?.difficulty!}
                        skillsRequired={plan?.skillsRequired!}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    containerImage: {
        width: '100%',
        height: 300,
        borderBottomEndRadius: 10,
        borderBottomStartRadius: 10,
        overflow: 'hidden',
    },
    containerData: {
        padding: 10,
    },
    title: {
        fontSize: 35,
        fontFamily: 'BarlowCondensed-Medium',
        fontWeight: '500',
    },
    description: {
        fontSize: 18,
        fontFamily: 'BarlowCondensed-Regular',
        fontWeight: '400',
    },
});

export default PlanDetail;
