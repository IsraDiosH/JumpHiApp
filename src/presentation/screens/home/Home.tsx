import { useQuery, useQueryClient } from '@tanstack/react-query';
import React, { FunctionComponent, useEffect } from 'react';
import {
    ActivityIndicator,
    Alert,
    Button,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { getFeed } from '../../../actions/user/user';
import LoadingScreen from '../../components/global/LoadingScreen';
import { useTheme } from '../../hooks/useTheme';
import HeaderVideo from '../../components/home/HeaderVideo';
import { RefreshControl } from 'react-native-gesture-handler';
import CarrouselReel from '../../components/home/CarrouselReel';
import MoreContent from '../../components/home/MoreContent';
import ButtonLinear from '../../components/global/ButtonLinear';
import CategoriesCarrousel from '../../components/home/CategoriesCarrousel';
import MediaBanner from '../../components/home/MediaBanner';
import CarrouselProducts from '../../components/home/CarrouselProducts';
import Animated, { FadeIn } from 'react-native-reanimated';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { NavigationParamBase } from '../../../infrastructure/interfaces/components/navigation/navigation';
import { useAuth } from '../../hooks/useAuth';
import HeaderStrike from '../../components/home/Header';
import { createOpenAppRegistry } from '../../../actions/application/application';

const Home: FunctionComponent = () => {
    const { theme } = useTheme();

    const navigation = useNavigation<NavigationProp<NavigationParamBase, 'PlanDetail'>>();

    const queryClient = useQueryClient();
    const { data, error, isLoading, isLoadingError, refetch } = useQuery({
        queryKey: ['feed-home'],
        queryFn: async () => {
            const { data } = await getFeed();
            console.log('se hizo un refetch');
            return data;
        }, //ms * s * m
        staleTime: 1000 * 60 * 5, // 5 minutos
        gcTime: 1000 * 60 * 30, // 30 minutos
        refetchOnWindowFocus: false, // Evita refetch al cambiar de pantalla
        refetchOnMount: false, // Evita refetch al montar el componente
        initialData: () => queryClient.getQueryData(['feed-home']),
    });

    useEffect(() => {
        (() => {
            createOpenAppRegistry().then((res) => {
                console.warn('se creo el open app registry');
            }).catch((err) => {
                console.warn('error al crear el open app registry');
            });
        })();
    }, []);

    const handleNavigationToCategories = () =>
        navigation.navigate('CategoriesSections' as never);

    if (isLoading) return <LoadingScreen />;
    if (isLoadingError || error) return <Text>Error to load):</Text>;

    return (
        <View style={{ flex: 1 }}>
            <SafeAreaView style={{ flex: 1, backgroundColor: theme.backgroundUniversal }}>
                <HeaderStrike />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    style={[
                        styles.container,
                        { backgroundColor: theme.backgroundUniversal },
                    ]}
                    refreshControl={
                        <RefreshControl
                            refreshing={isLoading}
                            onRefresh={refetch}
                            colors={['#F36E46', '#FF563D']}
                        />
                    }>
                    <View style={styles.containerHeader}>
                        <HeaderVideo randomVideo={data!.randomVideo} />
                    </View>
                    <View style={[styles.containerHeader, { paddingBottom: 0 }]}>
                        <Text style={[{ color: theme.text }, styles.JumpAiText]}>
                            JUMP{' '}
                            <Text style={{ fontFamily: 'BarlowCondensed-Medium' }}>AI</Text>
                        </Text>
                        <CarrouselReel data={data!.jumpAi} />
                    </View>
                    <Animated.View style={[styles.containerHeader, { paddingBottom: 0 }]}>
                        <Animated.Text
                            style={[{ color: theme.text }, styles.TopZipsText]}>
                            CATEGORIES{' '}
                        </Animated.Text>
                        <CategoriesCarrousel
                            data={data!.categories}
                            moreComponent={
                                <MoreContent onPress={() => Alert.alert('mas videos')} />
                            }
                        />
                    </Animated.View>
                    <View style={[styles.containerHeader, { paddingBottom: 0 }]}>
                        <Text style={[{ color: theme.text }, styles.TopZipsText]}>
                            TOP ZIPS
                        </Text>
                        <CarrouselReel
                            data={data!.topTen}
                            moreComponent={
                                <MoreContent
                                    onPress={handleNavigationToCategories}
                                    message="All rank videos"
                                />
                            }
                        />
                    </View>
                    {data!.mediaVideos && (
                        <View style={[styles.containerHeader, { paddingBottom: 0 }]}>
                            <Text style={[{ color: theme.text }, styles.TopZipsText]}>
                                HiLIGHTS
                            </Text>
                            <MediaBanner interview={data!.mediaVideos} />
                        </View>
                    )}
                    {data!.products && (
                        <View style={[styles.containerHeader, { paddingBottom: 0 }]}>
                            <Text style={[styles.JumpAiText, { color: theme.text }]}>
                                JUMP{' '}
                                <Text style={{ fontFamily: 'BarlowCondensed-Medium' }}>
                                    KICKS
                                </Text>
                            </Text>
                            <CarrouselProducts
                                data={data!.products}
                                moreComponent={
                                    <MoreContent
                                        message="All sneakers"
                                        onPress={() => navigation.navigate('Kicks' as never)}
                                    />
                                }
                            />
                        </View>
                    )}
                </ScrollView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    containerHeader: {
        padding: 2,
        marginBottom: 20,
    },
    JumpAiText: {
        fontSize: 40,
        fontFamily: 'BarlowCondensed-Bold',
        paddingHorizontal: 10,
        fontStyle: 'italic',
    },
    TopZipsText: {
        fontSize: 30,
        fontFamily: 'BarlowCondensed-Medium',
        paddingHorizontal: 10,
        fontStyle: 'normal',
    },
});

export default Home;