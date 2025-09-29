import React, { FunctionComponent, useEffect, useState } from "react";
import { Alert, Linking, Platform, Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { AvatarList } from "../../../infrastructure/interfaces/https/application";
import { getAvatarList } from "../../../actions/application/application";
import ImageCropPicker from "react-native-image-crop-picker";
import { SvgXml } from "react-native-svg";
import { FlatList } from "react-native-gesture-handler";
import useResponsive from "../../hooks/useResponsive";
import { selectedPicture } from '../../assets/icons/icons'
import { Camera, Plus } from "lucide-react-native";

type PropsSelectAvatar = {
    setImageProfile: (image: string | null) => void;
}

const SelectAvatar: FunctionComponent<PropsSelectAvatar> = ({ setImageProfile }): React.JSX.Element => {

    const [avatarList, setAvatarList] = useState<Array<AvatarList>>([]);
    const [profilePic, setProfilePic] = useState<string | null>(null);

    const { isTablet } = useResponsive();

    useEffect(() => {
        (async () => {
            const response = await getAvatarList();
            if (response.status === 200) {
                setAvatarList(response.data!);
            } else {
                Alert.alert('Wait a moment', 'We are having problems loading the avatars, please try again later');
            }
        })();
    }, []);

    const pickImage = async () => {
        try {
            const result = await ImageCropPicker.openPicker({
                width: 400,
                height: 400,
                cropping: true,
                includeBase64: true,
                includeExif: true
            });
            setImageProfile(Platform.OS == 'ios' ? result.sourceURL! : result.path!)
            setProfilePic(Platform.OS == 'ios' ? result.sourceURL! : result.path!)
        }
        catch (e: any) {
            if (e.message != 'User cancelled image selection') {
                Alert.alert('Attention', e.message, [
                    { text: 'Cancel', onPress: () => { } },
                    { text: 'OK', onPress: () => Linking.openSettings() }
                ]);
            }
        }
    }

    const handleSelectImageList = (item: AvatarList) => {
        if (profilePic === item.image) {
            setProfilePic(null);
            setImageProfile(null);
            return;
        }
        setImageProfile(item.image);
        setProfilePic(item.image);
    }

    const ButtonSelectPhoto = () => {
        return (
            <TouchableOpacity
                onPress={pickImage}
                style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: 50,
                    height: 50,
                    borderRadius: 100,
                    borderWidth: 2,
                    borderColor: '#F06F49',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#F06F49',
                    zIndex: 1000
                }}>
                <Plus size={30} color='#fff' />
            </TouchableOpacity>
        )
    }

    return (
        <View style={{ flex: 1 }}>
            <View>
                <View
                    style={[styles.containerImageRound, {
                        borderColor: profilePic ? '#F06F49' : '#C4C4C4',
                    }]}>
                    <ButtonSelectPhoto />
                    <Image
                        key={Date.now()}
                        source={{ uri: profilePic ? profilePic : '' }}
                        style={styles.imageRound}
                    />
                    {
                        profilePic === null && (
                            <SvgXml
                                width={200}
                                height={200}
                                xml={selectedPicture}
                                style={{
                                    ...styles.imageSVG,
                                }}
                            />
                        )
                    }
                </View>
            </View>
            <View>
                <FlatList
                    contentContainerStyle={styles.flatListStyle}
                    data={avatarList}
                    numColumns={4}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity
                            key={index}
                            style={{ borderWidth: profilePic === item.image ? 3 : 0, ...styles.buttonImageContainer }}
                            onPress={() => handleSelectImageList(item)}
                        >
                            <Image
                                style={{
                                    width: isTablet ? 200 : 85,
                                    height: isTablet ? 200 : 85,
                                }}
                                source={{ uri: item.image }}
                            />
                        </TouchableOpacity>
                    )}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    flatListStyle: {
        flexGrow: 1,
        paddingVertical: 30,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    buttonImageContainer: {
        margin: 5,
        borderColor: '#F06F49',
    },
    containerImageRound: {
        alignSelf: 'center',
        marginTop: 10,
        height: 200,
        width: 200,
        borderRadius: 1000,
        borderWidth: 5,
    },
    imageRound: {
        width: '100%',
        height: '100%',
        borderRadius: 100,
    },
    imageSVG: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
    }
})

export default SelectAvatar;
