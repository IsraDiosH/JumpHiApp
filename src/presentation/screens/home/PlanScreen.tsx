import { NavigationProp, RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { Alert, FlatList } from "react-native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";
import { useTheme } from "../../hooks/useTheme";
import LoadingScreen from "../../components/global/LoadingScreen";
import { getPlan } from "../../../actions/user/user";
import { Plan, VideoPlanList } from "../../../infrastructure/interfaces/https/user";
import PlanDetail from "../../components/home/plans/PlanDetail";
import VideoCardItem from "../../components/home/videos/VideoCardItem";
import { createPlanHistory } from "../../../actions/application/application";

const PlanScreen: FunctionComponent = () => {

    const { params: { planId, idVideoToPlay } } = useRoute<RouteProp<NavigationParamBase, 'PlanDetail'>>();

    console.log('planId del paramx', planId);
    console.log('idVideoToPlay del paramx', idVideoToPlay);

    const flatListRef = useRef<FlatList>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [plan, setPlan] = useState<Plan | null>(null);
    const [videos, setVideos] = useState<Array<VideoPlanList>>([]);
    const [indexToAnimate, setIndexToAnimate] = useState<number>(0);

    const { theme } = useTheme();
    
    const navigation = useNavigation<NavigationProp<NavigationParamBase, 'VideoZipScreen'>>();

    useEffect(() => {
        (async () => {

            const { data, status } = await getPlan(planId);

            if (status !== 200) {
                setLoading(false);
                Alert.alert('Error', 'Error to load plan');
                navigation.goBack();
                return;
            } else {
                setPlan(data?.plan!);
                setVideos(data?.videos!);

                setLoading(false);
            }
        })();
    }, []);


    useEffect(() => {

        if ((videos.length > 0) && (idVideoToPlay)) {
            const index = videos.findIndex((video) => String(video._id) === String(idVideoToPlay));
            setIndexToAnimate(index);
            if (flatListRef.current) {
                flatListRef.current?.scrollToIndex({ index: indexToAnimate, animated: true });
            }
        };

    }, [videos, idVideoToPlay, indexToAnimate]);

    const onPressVideo = async (video: VideoPlanList) => {

        createPlanHistory(video.plan).then((res) => {
            console.log('Plan history created', res);
        }).catch((err) => {
            console.log('Error to create plan history', err);
        }).finally(() => {
            console.log('Plan history created');
        });

        navigation.navigate('VideoZipScreen', { sourceVideo: video.file, coverImage: video.cover, idVideo: video._id });

    }

    if (loading) return <LoadingScreen />;

    return (
        <FlatList
            ref={flatListRef}
            ListHeaderComponent={() => <PlanDetail {...plan!} />}
            data={videos!}
            bounces={false}
            initialNumToRender={100}
            renderItem={({ item, index }) =>
                <VideoCardItem
                    {...item}
                    animationAutoScroll={idVideoToPlay !== undefined ? true : false}
                    index={index}
                    indexToAnimate={indexToAnimate}
                    onPressCard={() => onPressVideo(item)} 
                />
            }
            keyExtractor={(item) => item._id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
                paddingBottom: 100,
                flexGrow: 1,
                backgroundColor: theme.background,
            }}
            onScrollToIndexFailed={({ index }) => {
                if (!!idVideoToPlay) return;
                const wait = new Promise(resolve => setTimeout(resolve, 500));
                wait.then(() => {
                    setIndexToAnimate(index);
                    if (flatListRef.current) {
                        flatListRef.current?.scrollToIndex({ index: indexToAnimate, animated: true });
                    }
                });
            }}
        />
    );
};

export default PlanScreen;