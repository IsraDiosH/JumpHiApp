import { FunctionComponent, useState } from "react";
import useResponsive from "../../hooks/useResponsive";
import { TouchableOpacity, View } from "react-native";
import FastImage from "react-native-fast-image";
import { SvgXml } from "react-native-svg";
import { selectedPicture } from "../../assets/icons/icons";
import ModalAvatart from "./ModalAvatar";
import { PencilIcon } from "lucide-react-native";
import ImageViewerModal from "./BigImage";



interface EditPhotoProps {
    imageProfile?: string | null;
    setImageProfile: (image: string | null) => void;

}

const EditPhoto:FunctionComponent<EditPhotoProps> = (
    { imageProfile, setImageProfile } : EditPhotoProps
) =>{
    const { isTablet } = useResponsive();
    const [modalVisible, setModalVisible] = useState(false);
    const [imageViewerVisible, setImageViewerVisible] = useState(false);


    return (
        <View>
            <View>
                <TouchableOpacity
                   onPress={() => {
                    if (imageProfile) setImageViewerVisible(true);
                  }}>
                
                    {
                        imageProfile ? (
                            <FastImage 
                                source={{ uri: imageProfile }}
                                style = {{ 
                                    width: isTablet ? 130 : 115,
                                    height: isTablet ? 130 : 115,
                                    flex : -1,
                                    borderRadius: 100,
                                 }}
                            />
                        ) : (
                            <SvgXml
                                xml = {selectedPicture}
                                width={isTablet ? 130 : 115}
                                height={isTablet ? 130 : 115}
                                style = {{ 
                                    width: isTablet ? 130 : 115,
                                    height: isTablet ? 130 : 115,
                                    flex : -1,
                                 }}
                             />
                        )
                    }

                </TouchableOpacity>
                <TouchableOpacity
                onPress={() => setModalVisible(true)}
                style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: 35,
                    height: 35,
                    borderRadius: 100,
                    borderWidth: 2,
                    borderColor: '#F06F49',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#F06F49',
                    zIndex: 1000
                }}>
                <PencilIcon 
                size={20}
                color='#fff'
                />
                </TouchableOpacity>
            </View>
            <ModalAvatart
                modalVisible={modalVisible}
                onPressModalVisible={() => {
                    setModalVisible(false) 
                    console.log(imageProfile)}}
                setImageProfile={setImageProfile}
            />
         <ImageViewerModal
        imageUri={imageProfile}
        visible={imageViewerVisible}
        onClose={() => setImageViewerVisible(false)}
      />
        </View>
    )
}

export default EditPhoto;