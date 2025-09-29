// components/profile/WeightEditorModal.tsx
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Animated, { FadeIn } from "react-native-reanimated";
import MetricsInput from "../../components/auth/MetricsInput";
import useResponsive from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";
import ButtonLinear from "../../components/global/ButtonLinear";
import { UserInfo } from "../../../infrastructure/interfaces/https/user";

interface WeightEditorModalProps {
  visible: boolean;
  user: UserInfo | undefined;
  onClose: () => void;
  onUpdate: (metrics: any) => void;
}

const WeightEditorModal: FunctionComponent<WeightEditorModalProps> = ({
  visible,
  user,
  onClose,
  onUpdate,
}) => {
  const MountedComponent = useRef(false);
  const [metricSystem, setMetricSystem] = useState<'imperial' | 'metric'>(user?.bodySize?.ms || 'imperial');
  const { isTablet } = useResponsive();
  const theme = useTheme();

  const [tempWeight, setTempWeight] = useState(
    user?.bodySize?.ms === 'imperial' ? user?.bodySize?.lb : user?.bodySize?.kg
  );

  useEffect(() => {
    if (visible) {
      setTempWeight(user?.bodySize?.ms === 'imperial' ? user?.bodySize?.lb : user?.bodySize?.kg);
    }
  }, [visible, user]);

  const handleUpdate = () => {
    const updatedMetrics = {
      ...user?.bodySize,
      [user?.bodySize?.ms === 'imperial' ? 'lb' : 'kg']: tempWeight,
    };
    onUpdate(updatedMetrics);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
        <View style={[styles.modalContent, { backgroundColor: 'transparent', borderColor: 'transparent' }]}>
          <Text style={[styles.modalTitle, { fontSize: isTablet ? 50 : 40 }]}>
            Update Weight
          </Text>

          <View style={styles.container}>
            <Animated.Text
              entering={FadeIn.duration(1000).delay(100)}
              style={[styles.disclaimer, { fontSize: isTablet ? 20 : 14, color: theme.dark ? '#CCC' : '#666', textAlign: 'center', marginBottom: 20 }]}
            >
              Select your current weight
            </Animated.Text>

            {metricSystem === 'imperial' ? (
              <MetricsInput
                mountedRef={MountedComponent}
                setMetricSystem={() => setMetricSystem('metric')}
                placeholder="Pounds"
                indicator="lb"
                keyboardType="numeric"
                value={tempWeight?.toString() || ''}
                onChangeText={(text) => setTempWeight(Number(text))}
                width={isTablet ? '80%' : '80%'}
                indicatorWidth={isTablet ? '18%' : '18%'}
                widthContainer={'100%'}
                indexAnimationMultiplier={1}
                handleDone={() => {}}
              />
            ) : (
              <MetricsInput
                mountedRef={MountedComponent}
                setMetricSystem={() => setMetricSystem('imperial')}
                placeholder="Kilograms"
                indicator="kg"
                keyboardType="numeric"
                value={tempWeight?.toString() || ''}
                onChangeText={(text) => setTempWeight(Number(text))}
                width={isTablet ? '80%' : '80%'}
                indicatorWidth={isTablet ? '18%' : '18%'}
                widthContainer={'100%'}
                indexAnimationMultiplier={1}
                handleDone={() => {}}
              />
            )}

            <Animated.Text
              entering={FadeIn.duration(1000).delay(100)}
              style={[styles.disclaimer, { fontSize: isTablet ? 18 : 12, color: theme.dark ? '#999' : '#777', textAlign: 'center', marginTop: 20 }]}
            >
              Using {metricSystem} system? Click on the indicator to change
            </Animated.Text>
          </View>

          <View style={styles.buttonContainer}>
            <ButtonLinear
              colors={['#F36E46', '#FF563D']}
              borderRadius={7}
              text="UPDATE"
              width="100%"
              height={50}
              textSize={18}
              onPress={handleUpdate} // Actualiza solo al presionar "UPDATE"
            />

            <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
              <Text style={{ color: '#F36E46', fontSize: 16 }}>CANCEL</Text>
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
    padding: 10,
  },
  modalContent: {
    width: '90%',
    maxHeight: '70%',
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
  container: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  disclaimer: {
    fontFamily: 'BarlowCondensed-Light',
  },
  buttonContainer: {
    marginTop: 15,
  },
  cancelButton: {
    padding: 15,
    alignItems: 'center',
  },
});

export default WeightEditorModal;