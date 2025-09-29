import React, { FunctionComponent, useCallback, useEffect, useState } from "react";
import { Alert, SafeAreaView, StyleSheet, Text, View } from "react-native";
import BannerCarrousel from "../../components/global/BannerCarrousel";
import { FlatList, RefreshControl } from "react-native-gesture-handler";
import ItemLeaderboard from "../../components/leaderboard/itemLeaderboard";
import { getLeaderboard } from "../../../actions/application/application";
import { Leaderboard as L } from "../../../infrastructure/interfaces/https/leaderboard";
import { useTheme } from "../../hooks/useTheme";
import { getMonth } from "../../../utils/dates/getMonth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ButtonLinear from "../../components/global/ButtonLinear";
import { PeriodLeaderboard } from "../../../infrastructure/interfaces/components/leaderbord/Leaderborad";


const Leaderboard: FunctionComponent = () => {

    const [period, setPeriod] = useState<PeriodLeaderboard>('actual');
    const [refreshing, onRefresh] = useState<boolean>(false);

    const theme = useTheme();

    const qclient = useQueryClient();
    const { data: leaderboardData, error, isLoading, isLoadingError, refetch } = useQuery<L[]>({
        queryKey: ['leaderboard'],
        queryFn: async () => {
            const response = await getLeaderboard(period);
            if (response.status !== 200) {
                throw new Error('Failed to load leaderboard');
            }
            console.log('response.data', response.data);
            return response.data!;
        },
        retry: 2,
        retryDelay: 1000,
        refetchIntervalInBackground: true,
        refetchInterval: 1000 * 60 * 5,
        staleTime: 1000 * 60 * 5,
    });

    const handleRefresh = useCallback(async () => {
        onRefresh(true);
        // Invalida el caché y vuelve a solicitar los datos
        await qclient.invalidateQueries({ queryKey: 'leaderboard' });
        refetch();
        onRefresh(false);
    }, []);

    const handleSelectPeriod = async (period: PeriodLeaderboard) => {
        setPeriod(period);
        await qclient.invalidateQueries({ queryKey: 'leaderboard' });
        refetch();
    }

    const HeaderLeaderBoard = () => (
        <View style={styles.containerButton}>
            <ButtonLinear
                width={125}
                height={35}
                textSize={16}
                borderRadius={7}
                text={period === 'actual' ? 'View last month' : 'View actual month'}
                onPress={() => handleSelectPeriod(period === 'actual' ? 'last' : 'actual')}
            />
        </View>
    )

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.theme.backgroundUniversal }]}>
            <View style={styles.containerTitle}>
                <Text style={[styles.title, { color: theme.theme.text }]}>
                    {getMonth(new Date().getMonth())}
                </Text>
            </View>
            <BannerCarrousel
                widthg={'100%'}
                animated={true}
                delayToShow={1000}
            />
            <FlatList
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        title="Reloading the athlete list 💪🏻"
                        titleColor={theme.dark ? theme.theme.white : theme.theme.black}
                    />
                }
                stickyHeaderIndices={[0]}
                ListHeaderComponent={HeaderLeaderBoard}
                data={leaderboardData!}
                keyExtractor={(item) => item.owner._id}
                renderItem={({ item, index }) => (<ItemLeaderboard item={item} index={index} />)}
                contentContainerStyle={{ flexGrow: 1 }}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    containerTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    containerButton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    title: {
        marginRight: 15,
        fontFamily: 'BarlowCondensed-Bold',
        fontWeight: '600',
        alignSelf: 'flex-end',
        marginBottom: 10,
        fontSize: 36,
    },
    containerList: {
        flex: 1,
        backgroundColor: 'transparent',
    }
});

export default Leaderboard;