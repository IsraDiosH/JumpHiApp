import React, { FunctionComponent, memo, useEffect, useMemo, useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View, Modal } from "react-native";
import Animated, { Easing, FadeIn, PinwheelIn, SlideInDown, SlideInLeft } from "react-native-reanimated";
import useResponsive from "../../hooks/useResponsive";
import ButtonLinear from "../../components/global/ButtonLinear";
import { useTheme } from "../../hooks/useTheme";

interface PositionItem {
  id: number;
  name: string;
  label: string;
  image: any;
}

interface PositionSelectorProps {
  visible: boolean;
  currentPosition: string;
  onClose: () => void;
  onSave: (position: string) => void;
}

const PositionSelectorEdit: FunctionComponent<PositionSelectorProps> = ({
  visible,
  currentPosition,
  onClose,
  onSave
}) => {
  const [selectedPosition, setSelectedPosition] = useState(currentPosition);
  const AnimatedImage = Animated.createAnimatedComponent(Image);
  const mountedRef = useRef(false);
  const TouchableAnimated = Animated.createAnimatedComponent(TouchableOpacity);
  const { isTablet } = useResponsive();
  const theme = useTheme();

  const PositionsItems: PositionItem[] = useMemo(() => [
    {
      id: 1,
      name: 'Small Forward',
      label: 'SF - Small Forward',
      image: require('../../assets/signup/sfposition.png'),
    },
    {
      id: 2,
      name: 'Center',
      label: 'C - Center',
      image: require('../../assets/signup/centerposition.png'),
    },
    {
      id: 3,
      name: 'Shooting Guard',
      label: 'SG - Shooting Guard',
      image: require('../../assets/signup/sgposition.png'),
    },
    {
      id: 4,
      name: 'Power Forward',
      label: 'PF - Power Forward',
      image: require('../../assets/signup/pfposition.png'),
    },
    {
      id: 5,
      name: 'Point Guard',
      label: 'PG - Point Guard',
      image: require('../../assets/signup/pgposition.png'),
    },
  ], []);

  useEffect(() => {
    setTimeout(() => {
      mountedRef.current = true;
    }, 100);
  }, []);

  useEffect(() => {
    if (visible) {
      setSelectedPosition(currentPosition);
    }
  }, [visible, currentPosition]);

  const handleSelectPosition = (position: string) => {
    setSelectedPosition(position);
  }

  const handleSave = () => {
    onSave(selectedPosition);
    onClose();
  }

  const ItemShirt = memo(({ item }: { item: PositionItem }) => {
    return (
      <TouchableAnimated
        entering={mountedRef.current ? undefined : SlideInLeft.delay(100 * item.id)}
        style={{ margin: isTablet ? 10 : 5 }}
        onPress={() => handleSelectPosition(item.name)}
      >
        <AnimatedImage
          entering={
            mountedRef.current ? undefined :
              PinwheelIn.delay(110 * item.id).duration(300).easing(Easing.inOut(Easing.quad))
          }
          source={item.image}
          style={{
            width: isTablet ? 150 : 80,
            height: isTablet ? 150 : 80,
            borderColor: '#F36E46',
            borderWidth: selectedPosition === item.name ? (isTablet ? 6 : 3) : 0,
            borderRadius: 1000,
          }}
        />
        <Text style={[styles.positionLabel, { 
            
          fontSize: isTablet ? 20 : 14
        }]}>
          {item.label}
        </Text>
      </TouchableAnimated>
    );
  });

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
        <View style={[styles.modalContent, { 
          backgroundColor: 'transparent',
          borderColor: 'transparent',
        }]}>
          <Text style={[styles.modalTitle, { 
           // color: theme.dark ? '#fff' : '#000',
            fontSize: isTablet ? 50 : 40,
          }]}>
            Select Your Position
          </Text>

          <View style={styles.positionsContainer}>
            {PositionsItems.map((item, index) => (
              <ItemShirt key={index} item={item} />
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <ButtonLinear
              colors={['#F36E46', '#FF563D']}
              borderRadius={7}
              text="SAVE"
              width="100%"
              height={50}
              textSize={18}
              onPress={handleSave}
            />
            
            <TouchableOpacity 
              onPress={onClose}
              style={[styles.cancelButton, { marginTop: 10 }]}
            >
              <Text style={{ color: '#F36E46' }}>CANCEL</Text>
            </TouchableOpacity>
          </View>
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
    padding: 20,
    height: '150%',
    width: '100%',
  },
  modalContent: {
    width: '90%',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    maxHeight: '80%',
  },
  modalTitle: {
    fontFamily: 'BarlowCondensed-Bold',
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
    color: '#F36E46',
  },
  positionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  positionLabel: {
    fontFamily: 'BarlowCondensed-Regular',
    textAlign: 'center',
    marginTop: 5,
    color:'#fff'
    
  },
  buttonContainer: {
    marginTop: 20,
  },
  cancelButton: {
    padding: 10,
    alignItems: 'center',
  },
});

export default PositionSelectorEdit;