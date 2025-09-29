import React, { FunctionComponent } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import InputGlobal from "../global/InputGlobal";
import ButtonLinear from "../global/ButtonLinear";
import useResponsive from "../../hooks/useResponsive";
import useAuthStore from "../../store/useAuth";

interface WeightInputProps {
  metricSystem: 'imperial' | 'metric';
  onToggleSystem: () => void;
  onWeightChange: (value: string) => void;
  indexAnimationMultiplier?: number;
  mountedRef: React.RefObject<boolean>;
}

const WeightInput: FunctionComponent<WeightInputProps> = ({
  metricSystem,
  onToggleSystem,
  onWeightChange,
  indexAnimationMultiplier = 1,
  mountedRef
}) => {
  const { isTablet } = useResponsive();
  const metrics = useAuthStore(state => state.register?.metrics);

  return (
    <Animated.View
      entering={mountedRef.current ? undefined : FadeInLeft.delay(200 * indexAnimationMultiplier)}
      style={[styles.itemInput, {
        paddingHorizontal: isTablet ? 30 : 20,
        width: '100%',
      }]}
    >
      <InputGlobal
        value={metricSystem === 'imperial' 
          ? metrics?.lb?.toString() ?? '' 
          : metrics?.kg?.toString() ?? ''}
        placeholder={metricSystem === 'imperial' ? 'Pounds' : 'Kilograms'}
        keyboardType="numeric"
        onChangeText={onWeightChange}
        width={isTablet ? '80%' : '80%'}
        height={isTablet ? 80 : 50}
        textSize={isTablet ? 30 : 18}
        radius={7}
      />
      <ButtonLinear
        onPress={onToggleSystem}
        colors={['#F36E46', '#FF563D']}
        borderRadius={7}
        text={metricSystem === 'imperial' ? 'lb' : 'kg'}
        width={isTablet ? '18%' : '18%'}
        aling="center"
        height={isTablet ? 80 : 50}
        textSize={isTablet ? 40 : 25}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  itemInput: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});

export default WeightInput;