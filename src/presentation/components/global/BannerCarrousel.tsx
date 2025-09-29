import { FunctionComponent, useEffect, useRef, useState } from "react";
import { BannerCarrouselProps } from "../../../infrastructure/interfaces/components/global/BannerCarrousel";
import { Alert, Animated, Linking, StyleSheet, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { BannerItem } from "../../../infrastructure/interfaces/https/application";
import { getBannerCarrousel } from "../../../actions/application/application";
import Swiper from 'react-native-swiper';
import FastImage from 'react-native-fast-image';

const BannerCarrousel: FunctionComponent<BannerCarrouselProps> = ({
    pagination = false,
    marginVertical = 0,
    delayToShow = 2000,
    animated = true,
    widthg = '100%'
}) => {

    const [banners, setBanners] = useState<Array<BannerItem>>([]);
    const [visible, setVisible] = useState<boolean>(false);
    const animationRef = useRef(new Animated.Value(0)).current;
    const { height } = useWindowDimensions();


    const toggleExpand = () => {
        Animated.timing(animationRef, {
            toValue: visible ? 0 : 1,
            duration: 300,
            useNativeDriver: false
        }).start((event) => {
            if (event.finished && pagination) return setVisible(!visible)
        })
    }

    const animatedStyle = {
        height: animated ? animationRef.interpolate({
            inputRange: [0, 1],
            outputRange: [0, height * 0.11],
            extrapolate: 'clamp',
        }) : height * 0.11,
    }

    useEffect(() => {
        (
            async () => {
                const response = await getBannerCarrousel();
                if (response.status === 200) {
                    setBanners(response.data!);
                    console.log(response.data)
                }
                else {
                    Alert.alert('Wait a moment', 'We are having problems loading the banners, please try again later');
                }
            }
        )();
    }, [])

    const handlePublicity = (banner: BannerItem) => {
        if (!banner.external_link) return;
        Linking.openURL(banner.link);
    }

    setTimeout(() => {
        toggleExpand();
    }, delayToShow);


    if (banners.length === 0) return <View></View>;

    return (
        <View style={styles.container}>
            <Animated.View style={[animatedStyle, {
                width: widthg,
                marginVertical: marginVertical,
            }]}>
                <Swiper
                    autoplay
                    loop
                    autoplayTimeout={5}
                    showsPagination={pagination}
                    paginationStyle={{
                        display: visible ? 'flex' : 'none',
                        bottom: -15,
                    }}
                    activeDotStyle={{ backgroundColor: '#FD6850' }}

                >
                    {
                        banners.map((banner, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.containerBanner}
                                disabled={!banner.external_link}
                                onPress={() => handlePublicity(banner)}
                            >
                                <FastImage
                                    source={{ uri: banner.image, cache: FastImage.cacheControl.web }}
                                    resizeMode={FastImage.resizeMode.stretch}
                                    style={styles.imageBanner}
                                />
                            </TouchableOpacity>
                        ))
                    }
                </Swiper>
            </Animated.View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        height: 'auto',
        width: '100%',
    },
    containerBanner: {
        width: '100%',
        height: '100%',
        paddingHorizontal: 10,
    },
    imageBanner: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    }
});

export default BannerCarrousel