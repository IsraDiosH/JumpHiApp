import { FunctionComponent } from "react";
import { StyleSheet, Text, View } from "react-native";
import FastImage from "react-native-fast-image";
import ButtonLinear from "../global/ButtonLinear";
import { useTheme } from "../../hooks/useTheme";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";

export interface VideoCardProps{
    _id: string;
    title: string;
    description: string;
    file: string;
    cover: string;
}



const VideoCard:FunctionComponent<VideoCardProps>= ({_id,title,description,file,cover}) => {
    const {theme } = useTheme();
    const navigation = useNavigation<NavigationProp<NavigationParamBase,'VideoZipScreen'>>();
    const handlePlay = () => navigation.navigate('VideoZipScreen', { sourceVideo: file, coverImage: cover })
    return (
        <View style={style.cardContainer}>
            <View style={style.imageContainer}>
                <FastImage
                source={{uri: cover}}
                style = {style.thumbnail}
                />
                <View style={style.playButtonContainer}>
                   
                    <ButtonLinear
                        colors={['#F36E46', '#FF563D']}
                        text="PLAY"
                        textSize={30}
                        onPress={handlePlay}
                        width={100}
                        height={50}
                        borderRadius={7}
                        
                        />
                </View>
            </View>
            <View style={style.cardContent}>
                <Text style={[style.cardTitle,{color:theme.textSecondary}]}>{title}</Text>
                <Text style={[style.cardSubtitle,{color:theme.textSecondary}]}>{description}</Text>
            </View>
        </View>
    )
}
export default VideoCard;

const style = StyleSheet.create({
    cardContainer:{
        marginBottom: 10,
        padding:2,
        
    },
    imageContainer:{
        position: 'relative',
        width: '100%',
        height: 200,
    },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playButtonContainer: {
    position: 'absolute',
    top: 175,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 8,
  },
  cardTitle: {
    fontSize: 33,
    fontWeight: 'bold',
    fontFamily: 'BarlowCondensed-Bold',
  },
  cardSubtitle: {
    fontSize: 22,
    fontFamily: 'BarlowCondensed-Regular',


  },
})