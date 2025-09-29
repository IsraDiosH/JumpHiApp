import { FunctionComponent } from "react";
import { Photo } from "../../../infrastructure/interfaces/components/leaderbord/PhotoLeaderboard";
import {StyleSheet, View } from  "react-native"
import FastImage from "react-native-fast-image";
import { SvgXml } from "react-native-svg";
import {selectedPicture} from "../../assets/icons/icons";


const PhotoLeaderboard: FunctionComponent<Photo> = ({ imageUri, borderColor }) => {
    let image:boolean;
    borderColor = borderColor || 'red';
    
    if (imageUri === 'null') {
        image = false
    } else {
        image = true
    }

    return (
        <View style={[
            styles.container, {
                borderColor: borderColor,
                backgroundColor: !image ? 'white' : 'transparent',
                overflow: 'hidden'
            }]}
        >
            {
                image && (
                    <FastImage
                        source={{ 
                            uri: imageUri,
                            priority: FastImage.priority.high,
                            cache: FastImage.cacheControl.web
                        }}
                        style={{
                            width: 60,
                            height: 60,
                            borderRadius: 100,
                            overflow: 'hidden'
                        }}
                        resizeMode='cover'
                    />
                )
            }
            {
                !image && (
                    <SvgXml
                        width={50}
                        height={50}
                        xml={selectedPicture}
                    />
                )
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 60,
        height: 60,
        borderWidth: 2,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
});

export default PhotoLeaderboard;


