import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, View, Text, Pressable, AppState, AppStateStatus } from "react-native";
import VideoReproductor from "../../components/global/video/VideoReproductor";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";
import { OnLoadData, OnProgressData } from "react-native-video";
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import useVideoStore from "../../store/useVideoStore";
import { CrossIcon, Pause, PauseIcon, PlayIcon, StepBack, TimerIcon, Undo2, Volume, Volume1Icon, Volume2Icon, VolumeOffIcon, XIcon } from "lucide-react-native";
import LottieView from 'lottie-react-native';
import { finishVideoRegister } from "../../../actions/user/user";

const VideoZipScreen: FunctionComponent = () => {

    const { params: { sourceVideo, coverImage, idVideo } } = useRoute<RouteProp<NavigationParamBase, 'VideoZipScreen'>>();

    const {
        setOnProgressVideo,
        duration,
        setDuration,
        currentTime,
        setCurrentTime,
        setPaused,
        paused,
        setMuted,
        muted,
        clearData
    } = useVideoStore();

    const [loadingSource, setLoadingSource] = useState<boolean>(true);
    const [hiddenTimer, setHiddenTimer] = useState<boolean>(false);
    const [finishedVideo, setFinishedVideo] = useState<boolean>(false);

    const lottieReady = useRef<LottieView>(null);
    const lottieFinished = useRef<LottieView>(null);

    const navigation = useNavigation();

    //background handler
    const backgrounHandler = async (event: AppStateStatus) => {
        if (event === 'inactive') return setPaused(true);
        if (event === 'background') return setPaused(true);
        if (event === 'active') return setPaused(false);
    }

    useEffect(() => {
        const listener = AppState.addEventListener('change', backgrounHandler)
        return () => listener.remove();
    }, []);
    
    useEffect(() => {
        const unsuscribe = navigation.addListener('beforeRemove', (e) => {
            clearData();
        });
    
        return () => unsuscribe();
    }, [])

    const onLoadVideo = (e: OnLoadData) => {
        console.log('onLoadVideo', e);
        setDuration(e.duration);
        setLoadingSource(false);
        lottieReady.current?.play();
    }

    const onProgressvideo = (e: OnProgressData) => {
        setOnProgressVideo(e);
        setCurrentTime(e.currentTime);
    }

    const handleFinishVideo = () => {
        navigation.goBack();
        clearData();
        setFinishedVideo(false); 
    }

    const handleStartAnimationEnd = async () => {
        finishVideoRegister(idVideo!).then((response) => {
            console.log('response finish video', response);
            setFinishedVideo(true);
            lottieFinished.current?.play();
        }).catch((error) => {
            console.log('Error to finish video', error);
        });
        
    }

    const handleBack = () => {
        navigation.goBack();
        clearData();
    }

    return (
        <View style={styles.container}>
            {
                loadingSource && (
                    <View style={[StyleSheet.absoluteFill, styles.loadingContainer]}>
                        <ActivityIndicator size="large" color="orange" />
                    </View>
                )
            }
            <VideoReproductor
                source={sourceVideo}
                orientation="portrait"
                muted={muted}
                onEndVideo={handleStartAnimationEnd}
                onLoadVideo={onLoadVideo}
                paused={paused}
                onProgressVideo={onProgressvideo}
                nativeControls={false}

            >
                <LottieView
                    ref={lottieReady}
                    loop={false}
                    onAnimationFinish={() => setPaused(false)}
                    style={[StyleSheet.absoluteFill, {
                        transform: [{ scale: 1.3 }]
                    }]}
                    source={require('../../assets/lotties/timer.json')}
                />
                <LottieView
                    ref={lottieFinished}
                    loop={false}
                    onAnimationFinish={handleFinishVideo}
                    style={[StyleSheet.absoluteFill, {
                        opacity: finishedVideo ? 1 : 0,
                        transform: [{ scale: 1.3 }]
                    }]}
                    source={require('../../assets/lotties/Finished.json')}
                />
                <VideoReproductor.HeaderOptions>
                    <VideoReproductor.BackButton onPress={handleBack}>
                        <Undo2 size={30} color="#F06F49" />
                    </VideoReproductor.BackButton>
                    <VideoReproductor.MuteControl onPress={() => setMuted(!muted)}>
                        {
                            muted ?
                                <VolumeOffIcon size={30} color="#F06F49" /> :
                                <Volume2Icon size={30} color="#F06F49" />
                        }
                    </VideoReproductor.MuteControl>
                </VideoReproductor.HeaderOptions>
                <VideoReproductor.VideoControl>
                    <View style={styles.timerContainer}>
                        {
                            !hiddenTimer && (
                                <Pressable
                                    hitSlop={20}
                                    style={{ position: 'absolute', top: 5, right: 5 }}
                                    onPress={() => setHiddenTimer(true)}
                                >
                                    <XIcon size={30} color="#F06F49" />
                                </Pressable>
                            )
                        }
                        {
                            hiddenTimer && (
                                <Pressable onPress={() => setHiddenTimer(false)}>
                                    <TimerIcon size={35} color="#F06F49" />
                                </Pressable>
                            )
                        }
                        {
                            !hiddenTimer && (
                                <CountdownCircleTimer
                                    size={120}
                                    duration={duration}
                                    isPlaying={!paused}
                                    //@ts-ignore
                                    colors={['#73c200', '#ee8c01', '#F06F49']}
                                    initialRemainingTime={
                                        duration - currentTime
                                    }
                                    trailColor='#ffffff00'
                                    isSmoothColorTransition
                                    colorsTime={[duration, duration / 2, 0]}
                                >
                                    {({ remainingTime }) => (
                                        <Text style={{ fontSize: 30, color: '#F06F49' }}>
                                            {
                                                remainingTime.toString() === 'NaN' ? '0' : remainingTime.toString()
                                            }
                                        </Text>
                                    )}
                                </CountdownCircleTimer>
                            )
                        }
                    </View>
                    <VideoReproductor.PauseControl onPress={() => setPaused(!paused)}>
                        {
                            paused ?
                                <PlayIcon size={30} color="#FFF" /> :
                                <PauseIcon size={30} color="#FFF" />
                        }
                    </VideoReproductor.PauseControl>
                </VideoReproductor.VideoControl>
            </VideoReproductor>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        zIndex: 999,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    timerContainer: {
        position: 'relative',
        padding: 20,
        borderRadius: 10,
        backgroundColor: '#23232390',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10
    }
});

export default VideoZipScreen;