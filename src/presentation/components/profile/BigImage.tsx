import { CircleXIcon, ShieldCloseIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react-native";
import React, { FunctionComponent, useState } from "react";
import { Modal, TouchableOpacity, View, StyleSheet, Animated, Dimensions } from "react-native";
import FastImage from "react-native-fast-image";


interface ImageViewerModalProps {
  imageUri?: string | null;
  onClose: () => void;
  visible: boolean;
}

const ImageViewerModal: FunctionComponent<ImageViewerModalProps> = ({
  imageUri,
  onClose,
  visible,
}) => {
  const [scale] = useState(new Animated.Value(1));
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

  const handleZoomIn = () => {
    Animated.spring(scale, {
      toValue: 1.5,
      useNativeDriver: true,
    }).start();
  };

  const handleZoomOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  if (!imageUri) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        {/* Fondo oscuro */}
        <TouchableOpacity 
          style={styles.background} 
          activeOpacity={1} 
          onPress={onClose}
        />
        
        {/* Contenedor de imagen */}
        <View style={styles.imageContainer}>
          <Animated.View style={{ transform: [{ scale }] }}>
            <FastImage
              source={{ uri: imageUri }}
              style={[
                styles.fullSizeImage,
                { 
                  width: screenWidth * 0.9,
                  height: screenHeight * 0.7,
                }
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        </View>

        {/* Botones de control */}
        <View style={styles.controls}>
          <TouchableOpacity onPress={handleZoomIn} style={styles.controlButton}>
          <ZoomInIcon size={28} color="white" />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleZoomOut} style={styles.controlButton}>
          <ZoomOutIcon size={28} color="white" />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={onClose} style={styles.controlButton}>
            <CircleXIcon size={28} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullSizeImage: {
    borderRadius: 500,
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
  },
  controlButton: {
    padding: 10,
  },
});

export default ImageViewerModal;