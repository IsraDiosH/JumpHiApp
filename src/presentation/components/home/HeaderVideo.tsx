import React, { FunctionComponent } from "react";
import { Alert, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FeedData } from "../../../infrastructure/interfaces/https/user";
import ButtonLinear from "../global/ButtonLinear";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";
import FastImage from "react-native-fast-image";

//interfaz que hereda solo la propiedad randomVideo del tipo FeedData
interface HeaderVideoProps extends Pick<FeedData, 'randomVideo'> { }

const HeaderVideo: FunctionComponent<HeaderVideoProps> = ({ randomVideo }) => {

    const navigation = useNavigation<NavigationProp<NavigationParamBase, 'PlanDetail'>>();

    const handleGoToPlan = () => {
        navigation.navigate('PlanDetail', {
            planId: randomVideo?._id,
        });
    }

    return (
        <View style={styles.container}>
            <FastImage
                source={{ uri: randomVideo?.cover }}
                style={styles.imageHeaderStyle}
                resizeMode="cover"
            >
                <View style={styles.containerTitleVideo}>
                    <Text style={styles.titleStyle} ellipsizeMode="tail" numberOfLines={1}>
                        {
                            randomVideo?.title.toUpperCase() || 'Title'
                        }
                    </Text>
                </View>
            </FastImage>
            <View style={styles.containerButtonGo}>
                <TouchableOpacity
                    style={styles.buttonGo}
                    onPress={handleGoToPlan}
                >
                    <Text style={styles.textButtonGo}>
                        GO
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 250,
        backgroundColor: 'white',
        borderBottomEndRadius: 7,
        borderBottomStartRadius: 7,
        marginBottom: 20,
    },
    imageHeaderStyle: { flex: 1 },
    titleStyle: { color: 'white', fontSize: 40, fontFamily: 'BarlowCondensed-Bold', padding: 10 },
    containerTitleVideo: {
        backgroundColor: 'rgba(0,0,0,0.2)',
        position: 'absolute',
        top: 0,
        width: '100%',
        padding: 0
    },
    containerButtonGo: {
        position: 'absolute',
        zIndex: 999,
        bottom: 5,
        left: 5,
        width: '100%',
    },
    buttonGo: {
        backgroundColor: 'rgba(255,255,255,.3)',
        width: 100,
        height: 40,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textButtonGo: {
        color: 'white',
        fontSize: 30,
        fontFamily: 'BarlowCondensed-Regular',
        textAlign: 'center',
        fontWeight: 'bold',
        fontStyle: 'italic',
    }
});

export default HeaderVideo;
