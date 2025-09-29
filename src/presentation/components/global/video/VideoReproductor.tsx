import { useNavigation } from "@react-navigation/native";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { Alert, AppState, AppStateStatus, Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Video, { ReactVideoProps, VideoRef } from "react-native-video";
import useResponsive from "../../../hooks/useResponsive";
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring } from "react-native-reanimated";

interface VideoReproductorProps {
    orientation?: ReactVideoProps["fullscreenOrientation"];
    source: string;
    nativeControls: boolean;
    paused?: boolean;
    muted?: boolean;
    filter?: ReactVideoProps["filter"];
    ignoreSwitchIos?: ReactVideoProps["ignoreSilentSwitch"];
    onEndVideo?: ReactVideoProps["onEnd"];
    onLoadVideo?: ReactVideoProps["onLoad"];
    onProgressVideo?: ReactVideoProps["onProgress"];
    children: React.ReactNode;
}

interface ButtonVideoControlProps {
    onPress?: () => void;
    children: React.ReactNode;
}
interface HeaderOptionsProps {
    children: React.ReactNode;
}

interface PauseControlProps extends ButtonVideoControlProps { }
interface MuteControlProps extends ButtonVideoControlProps { }
interface BackButtonProps extends ButtonVideoControlProps { }

const VideoReproductor: FunctionComponent<VideoReproductorProps> & {
    PauseControl: typeof PauseControl;
    MuteControl: typeof MuteControl;
    BackButton: typeof BackButton;
    TimerControl: typeof TimerControl;
    HeaderOptions: typeof HeaderOptions;
    VideoControl: typeof VideoControl;
} = ({
    children,
    orientation = "portrait",
    source,
    nativeControls = true,
    paused,
    muted = false,
    filter,
    ignoreSwitchIos = "ignore",
    onEndVideo,
    onLoadVideo,
    onProgressVideo,
}) => {

        if (!nativeControls && orientation === 'landscape') {
            throw new Error('Controls must be false when orientation is landscape');
        }

        const [isVideoLoaded, setIsVideoLoaded] = useState(false);
        const videoRef = useRef<VideoRef>(null);
        const { pBottom, pTop } = useResponsive();

        const opacityLandScape = useSharedValue(0);
        const heightLandScape = useSharedValue(10);
        const widthLandScape = useSharedValue(10);
        const radiusLandScape = useSharedValue(100);
        const scaleLandScape = useSharedValue(1);

        useEffect(() => {
            if (orientation === 'landscape' && isVideoLoaded) {
                setTimeout(() => {
                    scaleLandScape.value = withSpring(1, { damping: 10, stiffness: 100 });
                    opacityLandScape.value = withSpring(1, { damping: 10, stiffness: 100 });
                    heightLandScape.value = withSpring(80, { damping: 10, stiffness: 100 });
                    widthLandScape.value = withSpring(280, { damping: 10, stiffness: 100 });
                    radiusLandScape.value = withSpring(10, { damping: 10, stiffness: 100 });

                    scaleLandScape.value = withDelay(4000, withSpring(0));
                }, 3000)
            }
        }, [orientation, isVideoLoaded])

        const opacityLandScapeStyle = useAnimatedStyle(() => {
            return {
                opacity: opacityLandScape.value,
                height: heightLandScape.value,
                width: widthLandScape.value,
                borderRadius: radiusLandScape.value,
                transform: [
                    { scale: scaleLandScape.value },
                    { translateX: -10 },
                    { translateY: 30 }
                ],
            }
        })

        const LandScapeIndicator = () => {
            return (
                <Animated.View style={[
                    opacityLandScapeStyle,
                    {
                        position: 'absolute',
                        top: '10%',
                        left: '20%',
                        //width: 200,
                        //height: 'auto',
                        padding: 10,
                        zIndex: 999,
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 10,
                        backgroundColor: '#F06F49',
                        borderRadius: 10,
                    }
                ]}>
                    <Text style={{ color: 'white', fontSize: 20, textAlign: 'center', fontFamily: 'BarlowCondensed-Regular' }}>
                        Rotate your device to landscape mode and set it to fullscreen
                    </Text>
                </Animated.View>
            )
        }

        return (
            <Video
                ref={videoRef}
                source={{
                    uri: `${source}`,
                    bufferConfig: {
                        minBufferMs: 20000,
                        maxBufferMs: 70000,
                        bufferForPlaybackMs: 6500,
                        bufferForPlaybackAfterRebufferMs: 5000,
                        cacheSizeMB: 100,
                    },
                }}
                resizeMode="cover"
                style={{
                    flex: 1,
                    zIndex: -1,
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    marginTop: orientation === 'landscape' ? pTop : 0,
                }}
                controls={nativeControls} 
                filter={filter}
                fullscreenOrientation={orientation}
                fullscreenAutorotate
                fullscreen={true}
                ignoreSilentSwitch={ignoreSwitchIos}
                preventsDisplaySleepDuringVideoPlayback
                volume={1}
                showNotificationControls
                onControlsVisibilityChange={(visible) => console.log(visible)}
                onFullscreenPlayerDidDismiss={() => console.log('dismiss')}
                onFullscreenPlayerDidPresent={() => console.log('present')}
                onFullscreenPlayerWillDismiss={() => console.log('will dismiss')}
                onFullscreenPlayerWillPresent={() => console.log('will present')}
                onLoad={(e) => {
                    onLoadVideo && onLoadVideo(e);
                    setIsVideoLoaded(true);
                }}
                onLoadStart={() => console.log('load start')}
                onEnd={onEndVideo}
                onProgress={onProgressVideo}
                repeat={false}
                muted={muted}
                paused={paused}
            >
                {
                    orientation === 'landscape' && <LandScapeIndicator />
                }
                {
                    (orientation !== 'landscape' || nativeControls) && children
                }
            </Video>
        );
    };

export const PauseControl: FunctionComponent<PauseControlProps> = ({ onPress, children }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={styles.pauseControlButton}
        >
            {children}
        </TouchableOpacity>
    )
}


export const MuteControl: FunctionComponent<MuteControlProps> = ({ onPress, children }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={styles.headerButton}
        >
            {children}
        </TouchableOpacity>
    )
}


export const BackButton: FunctionComponent<BackButtonProps> = ({ onPress, children }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={styles.headerButton}
        >
            {children}
        </TouchableOpacity>
    )
}

export const TimerControl: FunctionComponent<HeaderOptionsProps> = ({ children }) => {
    return (
        <View style={styles.containerControls}>
            {children}
        </View>
    )
}

export const HeaderOptions: FunctionComponent<HeaderOptionsProps> = ({ children }) => {
    const { pTop } = useResponsive();
    return (
        <View style={[styles.containerHeader, { top: pTop }]}>
           {children}
        </View>
    )
}

export const VideoControl: FunctionComponent<HeaderOptionsProps> = ({ children }) => {
    const { pBottom } = useResponsive();

    return (
        <View style={[styles.containerControls, { bottom: pBottom }]}>
            {children}
        </View>
    )
}

VideoReproductor.PauseControl = PauseControl;
VideoReproductor.MuteControl = MuteControl;
VideoReproductor.BackButton = BackButton;
VideoReproductor.TimerControl = TimerControl;
VideoReproductor.HeaderOptions = HeaderOptions;
VideoReproductor.VideoControl = VideoControl;

const styles = StyleSheet.create({
    containerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        padding: 10,
    },
    containerControls: {
        position: 'absolute',
        width: '100%',
        zIndex: 999,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerButton: {
        padding: 10,
        borderRadius: 10,
        backgroundColor: '#24242460',
    },
    pauseControlButton: {
        height: 70,
        width: 70,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 35,
        backgroundColor: '#F06F49',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.5,
    }
})

export default VideoReproductor;
