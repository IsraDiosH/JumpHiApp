import React, {FunctionComponent, useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import useResponsive from '../../hooks/useResponsive';
import CardCustom from '../global/CardCusto';
import LoadingView from '../global/LoagindView';
import {SkillRatingType} from '../../../infrastructure/interfaces/components/profile/SkillRatingType';
import { GetSkillRating } from '../../../actions/profile/userinfo';
import ProgressCategoryItem from './ProgressCategoryItem';
import { useTheme } from '../../hooks/useTheme';
import LoadingScreen from '../global/LoadingScreen';

const ProgressCategoriesContent: FunctionComponent = () => {
  const [skillRating, setSkillRating] = useState<SkillRatingType[] | null>();
  const [loading, setLoading] = useState<boolean>(true);
  const {isTablet} = useResponsive();
  const { theme } = useTheme();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const response = await GetSkillRating();
      if (response.status === 200) {
        setSkillRating(response.data);
        console.log(skillRating);
        setLoading(false);
      }
    })();
  }, []);

  return (
    <CardCustom
      width={'99%'}
      height={'auto'}
      touchable={false}
      backgroundColor={theme.backgroundUniversal}
      style={styles.containerCard}>
      <Text
        style={[
          styles.title,
          {
            fontSize: isTablet ? 46 : 26,
            color: theme.text,
          },
        ]}>
        {loading && 'Loading your Productivity...'}
        {!loading && 'Productivity'}
      </Text>
      {loading && <LoadingScreen />}
      {!loading && (
        <View style={styles.containerItems}>
          {skillRating?.map((item, index) => (
            <ProgressCategoryItem key={index} category={item} />
          ))}
        </View>
      )}
    </CardCustom>
  );
};

const styles = StyleSheet.create({
  containerCard: {
    padding: 10,
    borderRadius: 10,
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    fontFamily: 'BarlowCondensed-Medium',
    marginBottom: 10,
  },
  containerItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default ProgressCategoriesContent;
