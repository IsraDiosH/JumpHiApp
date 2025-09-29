import {FunctionComponent, useEffect, useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {Text} from 'react-native';
import {SafeAreaView, View} from 'react-native';
import ReturnButtn from '../../components/global/ReturnButtom';
import VideoCard, { VideoCardProps } from '../../components/media/VideoCard';
import { useTheme } from '../../hooks/useTheme';
import { getMedia } from '../../../actions/application/application';

const MediaScreen: FunctionComponent = () => {
    const {theme} = useTheme();
    
//   const video = [
//     {
//       _id: '1',
//       title: 'BALL HANDLING CHALLENGE',
//       description: 'CONE DRILLS THAT WILL IMPROVE YOUR BALL CONTROL',
//       cover:
//         'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-04-01%20at%201.06.09%E2%80%AFp.m.-YAUUz8qja4ckSwaCwlsQaEaFYx4Gsg.png', // Replace with your actual image URL
//         file:'',
//     },
//     {
//       _id: '2',
//       title: 'BALL HANDLING CHALLENGE',
//       description: 'CONE DRILLS THAT WILL IMPROVE YOUR BALL CONTROL',
//       cover:
//         'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-04-01%20at%201.06.09%E2%80%AFp.m.-YAUUz8qja4ckSwaCwlsQaEaFYx4Gsg.png', // Replace with your actual image URL
//         file:''
//     },
//   ];

    const [videos, setVideos] = useState<VideoCardProps[]>();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await getMedia();
                if (response.status === 200) {
                    setVideos(response.data);
                } else {
                    setError('Failed to fetch videos');
                }
            } catch (err) {
                console.log(err);
                setError('An error occurred while fetching videos');
            }
        };
        fetchVideos();
    }, []);

    



  return (
    <SafeAreaView style={[styles.container,{backgroundColor:theme.backgroundUniversal}]}>
      <ReturnButtn />
      <View style={styles.titleContainer}>
        <Text style={[styles.title,{color:theme.textSecondary}]}>Hi<Text style={[styles.titleHighlight,{color:theme.textSecondary}]}>LIGTHS</Text></Text>
        
      </View>
      <ScrollView style={styles.scrollView}>
        {videos?.map(item => (
          <VideoCard key={item._id} {...item} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 53,
    fontFamily: 'BarlowCondensed-Semibold',
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  titleHighlight: {
    fontFamily: 'BarlowCondensed-Regular',
    fontStyle: 'italic',
    fontSize: 53,
    letterSpacing: 1,

  },
  scrollView: {
    flex: 1,
    borderColor: 'transparent',
  },
  bottomPadding: {
  },
});

export default MediaScreen;
