import React, { FunctionComponent } from "react";
import { Image, StyleSheet, View } from "react-native";
import { Text } from "react-native";
import useResponsive from "../../hooks/useResponsive";
import Animated from "react-native-reanimated";
import AnimatedProgressBar from "../global/AnimatedProgressBar";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { ItemRecentPlanProps } from "../../../infrastructure/interfaces/components/profile/ItemRecentPlanProps";
import { PlanNavigationType } from "../../../infrastructure/interfaces/components/profile/PlanNavigation";
import CardCustom from "../global/CardCusto";
import { useTheme } from "../../hooks/useTheme";





const ItemRecentPlan: FunctionComponent<ItemRecentPlanProps> = ({ plan }) => {

    const { isTablet } = useResponsive();
    const navigation = useNavigation<StackNavigationProp<PlanNavigationType>>();
    const { theme } = useTheme();

    const handleGoToPlan = () => navigation.navigate('Videos', { plan: plan });

    return (
        <CardCustom
            width={isTablet ? '70%' : '100%'}
            height={isTablet ? 200 : 100}
            backgroundColor={theme.backgroundUniversal}
            style={styles.itemContainer}
            touchable={true}
            onPress={handleGoToPlan}
        >
            <View style={styles.imageChildren}>
                <Image
                    source={{ uri: plan.cover }}
                    style={styles.imageStyles}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.containerInfo}>
                <Text style={[styles.title, {
                    fontSize: isTablet ? 45 : 25,
                    color: theme.text,
                }]}>
                    {plan.title}
                </Text>
                <View style={styles.containerQuantity}>
                    <Text style={[styles.title, {
                        fontSize: isTablet ? 35 : 16,
                        color: theme.text,
                    }]}>
                        {plan.videoSeen} of {plan.videos} videos completed - {plan.percentage}%
                    </Text>
                    <AnimatedProgressBar
                        progressExpect={plan.percentage}
                        width={'95%'}
                        height={isTablet ? 10 : 5}
                        colorsProgress={['#FF5072', '#FFC353']}
                        backgroundColor="#E5E5E5"
                    />
                </View>
            </View>
        </CardCustom>
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        marginTop: 10,
        flexDirection: 'row',
    },
    imageChildren: {
        width: '30%',
        height: '100%',
        borderTopStartRadius: 10,
        borderBottomLeftRadius: 10,
        overflow: 'hidden',
    },
    imageStyles: {
        width: '100%',
        height: '100%',
    },
    containerInfo: {
        width: '70%',
        height: '100%',
        padding: 10,
    },
    title: {
        fontFamily: 'BarlowCondensed-Regular',
        color: '#545454'
    },
    containerQuantity: {
        flex: 1,
        justifyContent: 'space-evenly',
    }
})

export default ItemRecentPlan;
