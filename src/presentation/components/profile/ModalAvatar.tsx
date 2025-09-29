import {FunctionComponent, useEffect, useState} from 'react';
import {useTheme} from '../../hooks/useTheme';
import useResponsive from '../../hooks/useResponsive';
import {
  Alert,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {AvatarList} from '../../../infrastructure/interfaces/https/application';
import {getAvatarList} from '../../../actions/application/application';
import {FlatList} from 'react-native-gesture-handler';
import FastImage from 'react-native-fast-image';
import ImageCropPicker from 'react-native-image-crop-picker';
import {Platform} from 'react-native';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import ButtonLinear from '../global/ButtonLinear';

interface ModalAvatarProps {
  modalVisible: boolean;
  onPressModalVisible: () => void;
  setImageProfile: (image: string) => void;
}

const ModalAvatart: FunctionComponent<ModalAvatarProps> = ({
  modalVisible,
  onPressModalVisible,
  setImageProfile,
}: ModalAvatarProps) => {
  const {theme} = useTheme();
  const {isTablet} = useResponsive();
  const [avatars, setAvatars] = useState<Array<AvatarList>>([]);

  useEffect(() => {
    (async () => {
      const response = await getAvatarList();
      if (response.status === 200) setAvatars(response.data!);
      else
        Alert.alert(
          'Wait a moment',
          'We are having problems loading the avatars, please try again later',
        );
    })();
  }, []);

  const pickImage = async () => {
    try {
      const result = await ImageCropPicker.openPicker({
        width: 400,
        height: 400,
        cropping: true,
        includeBase64: true,
        includeExif: true,
      });
      setImageProfile(Platform.OS == 'ios' ? result.sourceURL! : result.path!);
      console.log(
        'Image selected from gallery: ',
        Platform.OS == 'ios' ? result.sourceURL! : result.path!,
      );
    } catch (e: any) {
      if (e.message != 'User cancelled image selection') {
        Alert.alert('Attention', e.message, [
          {text: 'Cancel', onPress: () => {}},
          {text: 'OK', onPress: () => Linking.openSettings()},
        ]);
      }
    }
  };

  const handleSelectImageList = (Item: AvatarList) => {
    if (Item.image === Item.image) {
      setImageProfile(Item.image);
      onPressModalVisible();
      return;
    }
    setImageProfile(Item.image);
    console.log(Item.image);
  };

  // Modifica tu componente así:

  

  return (
    <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={onPressModalVisible}
    >
        {/* Fondo semitransparente */}
        <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1}
            onPress={onPressModalVisible}
        />
        
        {/* Contenedor del modal (mitad inferior) */}
        <View style={[styles.modalContainer, { backgroundColor: theme.backgroundUniversal }]}>
            <Text style={[styles.title, { color: theme.text }]}>
                Choose your profile picture
            </Text>

            <FlatList
                data={avatars}
                numColumns={isTablet ? 5 : 4}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => handleSelectImageList(item)}
                        style={styles.imageContainer}
                    >
                        <FastImage
                            source={{ uri: item.image }}
                            style={styles.imageAvatar}
                            resizeMode="cover"
                        />
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.flatListContent}
            />

            <View style={styles.buttonContainer}>
                <ButtonLinear
                    text="Select from gallery"
                    onPress={pickImage}
                    width={isTablet ? 200 : 150}
                    height={50}
                    colors={['#F06F49', '#F06F49']}
                    borderRadius={10}
                />
            </View>
        </View>
    </Modal>
)
}

export default ModalAvatart;

const styles = StyleSheet.create({
modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
},
modalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%', // Mitad de la pantalla
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
},
title: {
    fontFamily: 'BarlowCondesed-SemiBold',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15,
},
flatListContent: {
    alignItems: 'center',
    paddingBottom: 10,
},
imageContainer: {
    margin: 8,
},
imageAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
},
buttonContainer: {
    alignItems: 'center',
    marginTop: 10,
},
});