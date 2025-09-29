import React, { FunctionComponent } from "react";
import { Alert, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { CategoryHome } from "../../../infrastructure/interfaces/https/user";
import { useTheme } from "../../hooks/useTheme";
import Animated, { BounceInDown } from "react-native-reanimated";
import FastImage from "react-native-fast-image";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";

interface CategoryItemProps {
    item: CategoryHome;
    index: number;
}

const CategoryItem: FunctionComponent<CategoryItemProps> = ({ item, index }) => {

    const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

    const navigation = useNavigation<NavigationProp<NavigationParamBase, 'PlanDetail'>>();

    const { theme } = useTheme();

    const handleNavigateToCategory = (id: string) => navigation.navigate('CategoryDetail', { id: id });

    return (
        <AnimatedTouchable
            entering={BounceInDown.delay(index * 100)}
            onPress={() => handleNavigateToCategory(item._id)}
            activeOpacity={0.6}
            style={[styles.container, { shadowColor: theme.text }]}
        >
            <FastImage
                style={{ flex: 1, overflow: 'hidden', borderRadius: 10 }}
                source={{ uri: item.cover }}
                resizeMode="cover" 
            >
                <View style={styles.contarinerText}>
                    <Text style={styles.textTitle} ellipsizeMode="tail" numberOfLines={2}>
                        {item.title}
                    </Text>
                </View>
            </FastImage>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 260,
        height: 150,
        backgroundColor: 'white',
        borderRadius: 10,
        shadowOffset: { width: 1, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 5,
    },
    imageStyle: {
        width: '100%',
        height: '100%',
    },
    contarinerText: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    textTitle: {
        color: 'white',
        fontSize: 30,
        paddingHorizontal: 10,
        fontFamily: 'BarlowCondensed-Medium',
    },
});

export default CategoryItem;
