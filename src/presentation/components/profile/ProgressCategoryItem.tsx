import React, { FunctionComponent } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Avatar } from "react-native-paper";
import AnimatedProgressBar from "../global/AnimatedProgressBar";
import useResponsive from "../../hooks/useResponsive";
import { ProgressCategoryItemsProps } from "../../../infrastructure/interfaces/components/profile/ProgressCategoryItemsProps";
import { useTheme } from "../../hooks/useTheme";


const ProgressCategoryItem: FunctionComponent<ProgressCategoryItemsProps> = ({ category }) => {

    const { isTablet } = useResponsive();
    const { theme } = useTheme();

    return (
        <View style={styles.container}>
            <View style={styles.avatarContainer}>
                <Avatar.Image
                    size={isTablet ? 45 : 25}
                    source={{ uri: category.cover }}
                    style={styles.avatar}
                />
            </View>
            <View style={styles.progressContainer}>
                <View style={styles.nameCategory}>
                    <Text style={[styles.nameCategoryTitle, {
                        fontSize: isTablet ? 45 : 17,
                        color: theme.text
                    }]}>
                        {
                            category.title.length > 14
                                ? category.title.slice(0, 14) + '...'
                                : category.title
                        }
                    </Text>
                    <Text style={[styles.nameCategoryTitle, {
                        fontSize: isTablet ? 40 : 15,
                        fontFamily: 'BarlowCondensed-Bold',
                        color: theme.text
                    }]}>
                        {category.percentage}%
                    </Text>
                </View>
                <View style={styles.progressBarContainer}>
                    <AnimatedProgressBar
                        progressExpect={parseInt(category.percentage)}
                        width={'90%'}
                        height={isTablet ? 15 : 7}
                        colorsProgress={['#FF5072', '#FFC353']}
                        backgroundColor="#E5E5E5"
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '50%',
        paddingVertical: 10,
        flexDirection: 'row',
    },
    avatar: {
        backgroundColor: 'transparent',
    },
    progressContainer: {
        width: '80%',
        paddingHorizontal: 5,
    },
    nameCategoryTitle: {
        color: '#545454',
        fontFamily: 'BarlowCondensed-Regular',
    },
    nameCategory: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    progressBarContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    avatarContainer: {
        width: '20%',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ProgressCategoryItem;
