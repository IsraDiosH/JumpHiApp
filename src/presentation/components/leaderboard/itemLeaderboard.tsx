import { FunctionComponent } from "react";
import { ItemLeaderboardProp } from "../../../infrastructure/interfaces/components/leaderbord/Leaderborad";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import PhotoLeaderboard from "./photoLeaderboard";
import { useTheme } from "../../hooks/useTheme";
import useResponsive from "../../hooks/useResponsive";

const ItemLeaderboard: FunctionComponent<ItemLeaderboardProp> = ({ item, index }) => {

    const theme = useTheme();
    const { isTablet, dWidth } = useResponsive();

    const getColorByPosition = (position: number) => {
        switch (position) {
            case 1:
                return '#FFD700';
            case 2:
                return '#C0C0C0';
            case 3:
                return '#CD7F32';
            default:
                return '#979797';
        }
    }

    const cutUsername = (username: string) => {
        if (username.length > 10) {
            return username.substring(0, 10) + '...';
        }
        else {
            return username;
        }
    }

    return (
        <View
            style={{
                ...style.container,
                marginVertical: isTablet ? 5 : 0,
                paddingHorizontal: isTablet ? 40 : 20,
            }}
        >
            <Animated.View
                entering={FadeInLeft.delay(index * 100).springify().damping(20)}
                style={[style.animatedViewStyle, {
                    backgroundColor: theme.theme.backgroundSecondary,
                    shadowColor: theme.theme.text,
                }]}
            >
                <View style={style.viewItem}>
                    <Text style={[style.textItem, {
                        color: getColorByPosition(index + 1),
                        fontSize: isTablet ? 40 : 23,
                        fontWeight: 'bold'
                    }]}>
                        {index + 1}
                    </Text>
                    <PhotoLeaderboard
                        imageUri={item.owner.photo}
                        borderColor={getColorByPosition(index + 1)}
                    />
                </View>
                <View style={style.viewNameViews}>
                    <Text style={[style.textName, {
                        fontSize: isTablet ? 35 : 24,
                        color: theme.theme.text
                    }]}>
                        {cutUsername(item.owner.name)}
                    </Text>
                    <Text style={[style.textItem, {
                        fontSize: isTablet ? 50 : 32,
                        color: '#FF6E24',
                    }]}>
                        {item.views}
                    </Text>
                </View>
            </Animated.View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    animatedViewStyle: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        margin: 10,
        marginBottom: 6,
        marginTop: 0,
        borderRadius: 12,
        height: 'auto',
        maxHeight: 200,
        elevation: 5,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: .10,
    },
    viewItem: {
        width: '25%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    viewNameViews: {
        width: '70%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    textItem: {
        fontWeight: 'bold',
        fontFamily: 'BarlowCondensed-Bold',
    },
    textName: {
        fontWeight: '600',
        fontFamily: 'BarlowCondensed-Regular',
    }
})

export default ItemLeaderboard;