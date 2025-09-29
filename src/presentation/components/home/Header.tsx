// HeaderStrike.tsx
import React, {FunctionComponent, useEffect, useState} from 'react';
import {View, Text, StyleSheet, StatusBar} from 'react-native';
import {useTheme} from '../../hooks/useTheme';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Feather} from 'lucide-react-native';
import FastImage from 'react-native-fast-image';
import { DailyProgressType } from '../../../infrastructure/interfaces/components/profile/DailyProgress';
import { GetDaylyProgress } from '../../../actions/profile/userinfo';
import { ProgressChart } from 'react-native-chart-kit';
import { getLeaderboard } from '../../../actions/application/application';
import { useAuth } from '../../hooks/useAuth';

interface IterfaceHeaderStrike {
  title: string;
  progress: string;
  score: number;
  streak: number;
}

const HeaderStrike: FunctionComponent = ({

}) => {
  const {theme} = useTheme();
  const [data, setData]  = useState<DailyProgressType | null>();
  const percentage = (data?.minutesWeek! * 100).toFixed(1);
  const [ leaderboard, setLeaderboard ] = useState<any>();
  const { sesionInfo } = useAuth();
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  useEffect(() => {
    (async () => {
      const response = await GetDaylyProgress();
      if (response.status === 200) {
        setData(response.data);
      }
    })();
  })

  useEffect(() => {
    (async () => {
      const response = await getLeaderboard('actual');
      if (response.status === 200) {
       setLeaderboard(response.data);
       console.log('hola',response.data);
       leaderboard.map((item: any) => {
          if (item._id === sesionInfo.idUser)
          {
            setScore(item.postion)
          }

      })
    }});
  })



  return (
    <View style={[styles.container,{backgroundColor: theme.backgroundUniversal}]}>
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <View style={styles.chartContainer}>
          <ProgressChart
           // data={{ data: [data?.minutesWeek!] }}
            data={{ data: [1000], labels: ['Week'] }}
            width={50}
            height={50}
            strokeWidth={12}
            radius={15}
            chartConfig={{
              color: (opacity = 1) => `rgba(255,70,53, ${opacity})`,
              backgroundGradientFromOpacity: 0,
              backgroundGradientToOpacity: 0,
          }}
            hideLegend
            style={{ 
             }}
          />
          <Text style={[styles.statValue,{
            marginTop: 10,
          }]}>{percentage}</Text>
          </View>
        </View>
        <View style={styles.spacer} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{score}</Text>
          {score == 0 ? (
            <FastImage
              source={require('../../assets/header/trophyOff.png')}
              style={{width: 30, height: 30}}
            />
          ) : (
            <FastImage
              source={require('../../assets/header/Trophy.png')

              }
              
              style={{width: 30, height: 30,}}
            />
          )}
        </View>
        <View style={styles.spacer2} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{streak}</Text>
          {streak == 0 ? (
            <FastImage
              source={require('../../assets/header/Flame2.png')}
              style={{width: 30, height: 30}}
            />
          ) : (
            <FastImage
              source={require('../../assets/header/Flame1.png')}
              style={{width: 30, height: 30}}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 5,
  },
  statsBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 0,
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 25,
    color: '#F36E46',
    fontFamily: 'BarlowCondensed-Regular',

  },
  spacer: {
    flex: 2,
  },
  spacer2: {
    flex: 1,
  },
  progressContainer: {
    alignItems: 'center',
  },
  chartContainer:{
    marginRight:0,
    flexDirection: 'row',
    
  }
});

export default HeaderStrike;
