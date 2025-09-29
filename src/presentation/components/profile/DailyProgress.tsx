import { FunctionComponent, useEffect, useState } from 'react';
import { ProgressChart } from 'react-native-chart-kit';

import { useNavigation } from '@react-navigation/native';
import CardCustom from '../global/CardCusto';
import { Text } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';
import ButtonLinear from '../global/ButtonLinear';
import { DailyProgressType } from '../../../infrastructure/interfaces/components/profile/DailyProgress';
import LoadingView from '../global/LoagindView';
import { GetDaylyProgress } from '../../../actions/profile/userinfo';
import { useTheme } from '../../hooks/useTheme';
import useResponsive from '../../hooks/useResponsive';

const DailyProgress: FunctionComponent = () => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<DailyProgressType | null>();
    const percentage = (data?.minutesWeek! * 100).toFixed(1);
    const fontSizeBasedOnLenght = percentage.length > 4 ? 20 : 30;

    const navigation = useNavigation();

    const { theme } = useTheme();
    const { isTablet } = useResponsive();


    useEffect(() => {
        (async () => {
            setLoading(true);
            const response = await GetDaylyProgress();
            if (response.status === 200) {
                setData(response.data);
                setLoading(false);
            }
        })();
    }, []);

    const handlenavigationtoTimeTracking = () => {
        navigation.navigate('edit-stat' as never);
    };

    return <CardCustom
        width={'99%'}
        height={'auto'}
        style={styles.container}
        backgroundColor={theme.backgroundUniversal}
    >
        <Text style={{
            ...styles.title,
            color: theme.text,
            fontSize: 26,
            color: theme.text,
        }}>
            {
                loading && 'Loading your progress...'
            }
            {
                !loading && data?.timeActive && 'Daily Progress'
            }
            {
                !loading && !data?.timeActive && 'For a better experience, activate the time tracking'
            }
        </Text>
        {
            loading && <LoadingView />
        }
        {
            !loading && !data?.timeActive && (
                <ButtonLinear
                    onPress={handlenavigationtoTimeTracking}
                    text={'Active now'}
                    borderRadius={10}
                    width={200}
                    height={60}
                />
            )
        }
        {
            !loading && data?.timeActive && (
                <>
                    <View style={styles.containerRings}>
                        {
                            data?.percentTimePerDay.map((day, index) => (
                                <View key={index} style={[styles.containerItemRing, {
                                    width: isTablet ? 60 : 45,
                                    height: isTablet ? 60 : 45,
                                }]}>
                                    <Text style={{
                                        transform: [{ translateX: -percentage.length * 2 }],
                                        fontSize: 18,
                                        color: theme.text,
                                        ...styles.textLabel
                                    }}>
                                        {day.label.charAt(0).toUpperCase()}
                                    </Text>
                                    <ProgressChart
                                        data={{ data: [day.percent] }}
                                        width={45}
                                        height={45}
                                        strokeWidth={10}
                                        radius={17}
                                        chartConfig={{
                                            color: (opacity = 1) => `rgba(255,70,53, ${opacity})`,
                                            backgroundGradientFromOpacity: 0,
                                            backgroundGradientToOpacity: 0,
                                        }}
                                        hideLegend
                                        style={{
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            
                                        }}
                                    />
                                </View>
                            ))
                        }
                    </View>
                    <Text style={{
                        ...styles.title,
                        fontSize: 26,
                        color: theme.text,
                    }}>
                        Total Effort
                    </Text>
                    <View style={styles.containerWeekRing}>
                        <Text style={{
                            transform: [{ translateX: -percentage.length * 8 }],
                            fontSize: fontSizeBasedOnLenght,
                            textAlign: 'center',
                            color: theme.text,
                            ...styles.textLabel
                        }}>
                            {/*{(data?.minutesWeek! * 100).toFixed(1)}% */}
                            {percentage}%
                        </Text>
                        <ProgressChart
                            data={{ data: [data?.minutesWeek!], labels: ['Week'] }}
                            width={200}
                            height={200}
                            strokeWidth={30}
                            radius={80}
                            chartConfig={{
                                color: (opacity = 1) => `rgba(255,70,53, ${opacity})`,
                                backgroundGradientFromOpacity: 0,
                                backgroundGradientToOpacity: 0,
                            }}
                            hideLegend
                        />
                    </View>
                </>
            )
        }
    </CardCustom>
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderRadius: 10,
        alignSelf: 'center',

    },
    containerRings: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        textAlign: 'center',
        fontFamily: 'BarlowCondensed-Medium',
        marginBottom: 10,
    },
    textLabel: {
        position: 'absolute',
        left: '50%',
        fontFamily: 'BarlowCondensed-BoldItalic',
    },
    containerItemRing: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerWeekRing: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default DailyProgress;
