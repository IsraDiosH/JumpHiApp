// components/profile/HeightEditorModal.tsx
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Animated, { FadeIn } from "react-native-reanimated";
import MetricsInput from "../../components/auth/MetricsInput";
import useResponsive from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";
import ButtonLinear from "../../components/global/ButtonLinear";
import { UserInfo } from "../../../infrastructure/interfaces/https/user";

interface HeightEditorModalProps {
  visible: boolean;
  user: UserInfo | undefined;
  onClose: () => void;
  onUpdate: (metrics: any) => void;
}

const HeightEditorModal: FunctionComponent<HeightEditorModalProps> = ({
  visible,
  user,
  onClose,
  onUpdate,
}) => {
  const MountedComponent = useRef(false);
  const [metricSystem, setMetricSystem] = useState<String>(user?.bodySize?.ms || 'imperial');
  const { isTablet } = useResponsive();
  const theme = useTheme();

  // Estado temporal para la estatura
  const [tempHeight, setTempHeight] = useState({
    ft: user?.bodySize?.ft || 0,
    in: user?.bodySize?.in || 0,
    cm: user?.bodySize?.cm || 0,
  });

  useEffect(() => {
    // Sincronizar el estado temporal con los valores del usuario cuando el modal se abre
    if (visible) {
      setTempHeight({
        ft: user?.bodySize?.ft || 0,
        in: user?.bodySize?.in || 0,
        cm: user?.bodySize?.cm || 0,
      });
      setMetricSystem(user?.bodySize?.ms || 'imperial');
    }
  }, [visible, user]);

  const handleUpdate = () => {
    // Crear un objeto actualizado con los valores temporales
    const updatedMetrics = {
      ...user?.bodySize,
      ...tempHeight,
      ms: metricSystem,
    };

    // Llamar a la función de actualización con los valores temporales
    onUpdate(updatedMetrics);

    // Cerrar el modal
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
            Update Height
          </Text>

          <View style={styles.container}>
            <Animated.Text
              entering={FadeIn.duration(1000).delay(100)}
              style={[styles.disclaimer, { fontSize: isTablet ? 20 : 14, color: theme.dark ? '#CCC' : '#666', textAlign: 'center', marginBottom: 20 }]}
            >
              Select your current height
            </Animated.Text>

            {metricSystem === 'imperial' ? (
              <View style={{ flexDirection: 'row', width: '100%' }}>
                <View style={{ width: '50%', paddingRight: 10 }}>
                  <MetricsInput
                    mountedRef={MountedComponent}
                    setMetricSystem={() => setMetricSystem('metric')}
                    placeholder="Feet"
                    indicator="ft"
                    keyboardType="numeric"
                    value={tempHeight.ft.toString()}
                    onChangeText={(value: string) =>
                      setTempHeight((prev) => ({ ...prev, ft: parseFloat(value) || 0 }))
                    }
                    width={'100%'}
                    indicatorWidth={isTablet ? '30%' : '30%'}
                    widthContainer={'100%'}
                    indexAnimationMultiplier={1}
                    handleDone={() => {}}
                  />
                </View>
                <View style={{ width: '50%', paddingLeft: 10 }}>
                  <MetricsInput
                    mountedRef={MountedComponent}
                    setMetricSystem={() => setMetricSystem('metric')}
                    placeholder="Inches"
                    indicator="in"
                    keyboardType="numeric"
                    value={tempHeight.in.toString()}
                    onChangeText={(value: string) =>
                      setTempHeight((prev) => ({ ...prev, in: parseFloat(value) || 0 }))
                    }
                    width={'100%'}
                    indicatorWidth={isTablet ? '30%' : '30%'}
                    widthContainer={'100%'}
                    indexAnimationMultiplier={2}
                    handleDone={() => {}}
                  />
                </View>
              </View>
            ) : (
              <MetricsInput
                mountedRef={MountedComponent}
                setMetricSystem={() => setMetricSystem('imperial')}
                placeholder="Centimeters"
                indicator="cm"
                keyboardType="numeric"
                value={tempHeight.cm.toString()}
                onChangeText={(value: string) =>
                  setTempHeight((prev) => ({ ...prev, cm: parseFloat(value) || 0 }))
                }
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

export default HeightEditorModal;