import React, { FunctionComponent } from "react";
import { Image, StyleSheet, View } from "react-native";
import { MediaVideo } from "../../../infrastructure/interfaces/https/user";
import Svg, { Defs, G, LinearGradient, Polygon, Stop, Use } from "react-native-svg";
import ButtonLinear from "../global/ButtonLinear";
import FastImage from "react-native-fast-image";
import { useNavigation } from "@react-navigation/native";

interface MediaBannerProps {
    interview: MediaVideo
}

const MediaBanner: FunctionComponent<MediaBannerProps> = ({ interview }) => {
    const navigation = useNavigation();

    const handleNavigationMedia = () => {
        navigation.navigate('Media' as never)
    }
    return (
        <View style={styles.container}>
            <FastImage
                style={{ width: '100%', height: 250 }}
                source={{ uri: interview.home_thumb }}
                resizeMode="cover"
            />
            <View style={styles.containerButtons}>
                {/* <ButtonLinear
                    colors={['#5DCE59', '#00CEFE']}
                    text="VIEW ALL"
                    textSize={30}
                    onPress={() => { }}
                    width={123}
                    height={60}
                    borderRadius={7}
                /> */}
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    text="VIEW ALL"
                    textSize={30}
                    onPress={handleNavigationMedia}
                    width={123}
                    height={60}
                    borderRadius={7}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 300,
    },
    containerButtons: {
        position: 'absolute',
        bottom: 20,
        alignItems: 'center', 
        flexDirection: 'row',
        justifyContent: 'center', 
        gap: 30, 
        width: '100%',
    }
});

export default MediaBanner;