import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, TouchableOpacity, View, Text, Alert, Modal } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { UserInfo } from "../../../infrastructure/interfaces/https/user";
import { useTheme } from "react-native-paper/src/core/theming";
import ButtonLinear from "../global/ButtonLinear";

interface StrongHandSelectorProps {
  visible: boolean;
  currentHand: string;
  onClose: () => void;
  onSave: (hand: string) => void;
  user?: UserInfo;
}

const StrongHandSelector: FunctionComponent<StrongHandSelectorProps> = ({
  visible,
  currentHand,
  onClose,
  onSave,
  user
}) => {
  const [selectedHand, setSelectedHand] = useState(currentHand);
  const theme = useTheme();
  const mountedAnimation = useRef(false);

  const TouchableAnimated = Animated.createAnimatedComponent(TouchableOpacity);

  const itemsCircles = useMemo(() => {
    return [
      {
        id: 1,
        title: 'Left hand',
        value: 'Left hand'
      },
      {
        id: 2,
        title: 'Both hands',
        value: 'Both hands'
      },
      {
        id: 3,
        title: 'Right hand',
        value: 'Right hand'
      }
    ]
  }, []);

  useEffect(() => {
    const mountedControl = setTimeout(() => {
      mountedAnimation.current = true;
    }, 100)

    return () => clearTimeout(mountedControl);
  }, []);

  useEffect(() => {
    if (visible) {
      setSelectedHand(currentHand);
    }
  }, [visible, currentHand]);

  const handleSelectHand = (hand: string) => {
    setSelectedHand(hand);
  }

  const handleSave = () => {
    if (!selectedHand) {
      Alert.alert('Error', 'Please select a hand');
      return;
    }
    onSave(selectedHand);
    onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
        <View style={[styles.modalContent, { 
          backgroundColor:'transparent',
          borderColor: 'transparent',
        }]}>
          <Text style={[styles.modalTitle, { 
            //color: theme.dark ? '#fff' : '#000',
            fontSize: 30,
            marginBottom: 10
          }]}>
            Edit Strong Hand
          </Text>

          <View style={styles.containerCircles}>
            {itemsCircles.map((item, index) => (
              <TouchableAnimated
                entering={
                  !mountedAnimation.current ?
                    FadeInLeft.duration(500).delay(100 * index) : undefined
                }
                key={index}
                onPress={() => handleSelectHand(item.value)}
                style={[styles.circle, {
                  borderColor: selectedHand === item.value ? '#F36E46' : theme.dark ? '#000' : '#fff',
                  backgroundColor: selectedHand === item.value ? '#F36E46' : 'transparent',
                }]}
              >
                <Text style={[styles.textCircle, {
                  color: selectedHand === item.value ? '#fff' : theme.dark ? '#F36E46' : '#F36E46',
                }]}>
                  {item.title}
                </Text>
              </TouchableAnimated>
            ))}
          </View>

          <View style={styles.buttonContainer}>
            <ButtonLinear
              colors={['#F36E46', '#FF563D']}
              borderRadius={7}
              text="UPDATE"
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
  },
  modalContent: {
    width: '90%',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalTitle: {
    fontFamily: 'BarlowCondensed-Bold',
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
    color: '#F36E46',
  },
  containerCircles: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 10,
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  textCircle: {
    fontFamily: 'BarlowCondensed-Regular',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 20,
  },
  cancelButton: {
    padding: 10,
    alignItems: 'center',
  },
});

export default StrongHandSelector;