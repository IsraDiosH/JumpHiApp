import React, { FunctionComponent, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { VideoPlanList } from "../../../../infrastructure/interfaces/https/user";
import FastImage from "react-native-fast-image";
import PremiumPadlock from "../../global/PremiumPadlock";
import { ChartNoAxesColumnDecreasingIcon, EyeIcon, TimerIcon } from "lucide-react-native";
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

interface VideoCardItemProps extends VideoPlanList {
    animationAutoScroll?: boolean;
    indexToAnimate?: number;
    index: number;
    onPressCard: () => void;
}

const VideoCardItem: FunctionComponent<VideoCardItemProps> = (video) => {

    const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

    //animation heart beat
    const scaleHeartBeat = useSharedValue(1);

    const styeHeartBeat = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scaleHeartBeat.value }]
        }
    });

    useEffect(() => {
        if (!video.animationAutoScroll) return;
        if (video.index !== video.indexToAnimate) return;

        const intervalo = setInterval(() => {
            scaleHeartBeat.value = withSpring(1.1, {
                damping: 2,
                stiffness: 100,
                reduceMotion: ReduceMotion.System,
            });
            setTimeout(() => {
                scaleHeartBeat.value = withSpring(1);
            }, 200);
        }, 1000);

        return () => {
            clearInterval(intervalo);
        }
    }, [video.index, video.indexToAnimate, video.animationAutoScroll]);

    return (
        <AnimatedTouchable
            style={[styles.container, styeHeartBeat]}
            activeOpacity={0.9}
            onPress={video.onPressCard}
        >
            <FastImage
                source={{ uri: video.cover }}
                style={styles.imageBackground}
                resizeMode="cover"
            >
                <View style={styles.containerShadow}>
                    {
                        video.premiumContent && <PremiumPadlock />
                    }
                    <View style={{ position: 'absolute', top: 10, left: 10, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 5 }}>
                        <EyeIcon size={20} color={'white'} />
                        <Text style={{ color: 'white', fontSize: 12, fontFamily: 'BarlowCondensed-Medium' }}>
                            {video.views} views
                        </Text>
                    </View>
                    <View style={styles.containerTitleCard}>
                        <Text
                            style={styles.titleCard}
                            ellipsizeMode="tail"
                            numberOfLines={2}
                        >
                            {video.title.toUpperCase()}
                        </Text>
                    </View>
                    <View style={styles.containerIndicators}>
                        <View style={styles.indicatorContainer}>
                            <TimerIcon size={20} color={'#D3D3D3'} />
                            <Text style={styles.textIndicator}>
                                {video.duration} s
                            </Text>
                        </View>
                        <View style={styles.indicatorContainer}>
                            <ChartNoAxesColumnDecreasingIcon size={20} color={'#D3D3D3'} />
                            <Text style={styles.textIndicator}>
                                {video.dificulty}
                            </Text>
                        </View>
                    </View>
                </View>
            </FastImage>
        </AnimatedTouchable>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 10,
    },
    imageBackground: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        overflow: 'hidden'
    },
    containerShadow: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)'
    },
    containerTitleCard: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'white',
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'flex-start'
    },
    titleCard: {
        fontSize: 25,
        fontFamily: 'BarlowCondensed-Medium',
        color: 'white'
    },
    containerIndicators: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    indicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'white',
        padding: 5,
        gap: 5,
    },
    textIndicator: {
        color: '#D3D3D3',
        fontSize: 15,
        fontFamily: 'BarlowCondensed-Medium'
    }
});

export default VideoCardItem;
