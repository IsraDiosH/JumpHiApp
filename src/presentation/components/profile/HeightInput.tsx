import React, { FunctionComponent } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import InputGlobal from "../global/InputGlobal";
import ButtonLinear from "../global/ButtonLinear";
import useResponsive from "../../hooks/useResponsive";
import useAuthStore from "../../store/useAuth";

interface HeightInputProps {
  metricSystem: 'imperial' | 'metric';
  onToggleSystem: () => void;
  onHeightChange: (value: string, type?: 'ft' | 'in') => void;
  indexAnimationMultiplier?: number;
  mountedRef: React.RefObject<boolean>;
}

const HeightInput: FunctionComponent<HeightInputProps> = ({
  metricSystem,
  onToggleSystem,
  onHeightChange,
  indexAnimationMultiplier = 1,
  mountedRef
}) => {
  const { isTablet } = useResponsive();
  const metrics = useAuthStore(state => state.register?.metrics);

  if (metricSystem === 'imperial') {
    return (
      <View style={{ flexDirection: 'row', width: '100%' }}>
        <Animated.View
          entering={mountedRef.current ? undefined : FadeInLeft.delay(200 * indexAnimationMultiplier)}
          style={[styles.itemInput, {
            paddingHorizontal: isTablet ? 30 : 20,
            width: '50%',
          }]}
        >
          <InputGlobal
            value={metrics?.ft?.toString() ?? ''}
            placeholder="Feet"
            keyboardType="numeric"
            onChangeText={(value) => onHeightChange(value, 'ft')}
            width={isTablet ? '60%' : '60%'}
            height={isTablet ? 80 : 50}
            textSize={isTablet ? 30 : 18}
            radius={7}
          />
          <ButtonLinear
            onPress={onToggleSystem}
            colors={['#F36E46', '#FF563D']}
            borderRadius={7}
            text="ft"
            width={isTablet ? '40%' : '40%'}
            aling="center"
            height={isTablet ? 80 : 50}
            textSize={isTablet ? 40 : 25}
          />
        </Animated.View>
        
        <Animated.View
          entering={mountedRef.current ? undefined : FadeInLeft.delay(200 * (indexAnimationMultiplier + 1))}
          style={[styles.itemInput, {
            paddingHorizontal: isTablet ? 30 : 20,
            width: '50%',
          }]}
        >
          <InputGlobal
            value={metrics?.in?.toString() ?? ''}
            placeholder="Inches"
            keyboardType="numeric"
            onChangeText={(value) => onHeightChange(value, 'in')}
            width={isTablet ? '60%' : '60%'}
            height={isTablet ? 80 : 50}
            textSize={isTablet ? 30 : 18}
            radius={7}
          />
          <ButtonLinear
            onPress={onToggleSystem}
            colors={['#F36E46', '#FF563D']}
            borderRadius={7}
            text="in"
            width={isTablet ? '40%' : '40%'}
            aling="center"
            height={isTablet ? 80 : 50}
            textSize={isTablet ? 40 : 25}
          />
        </Animated.View>
      </View>
    );
  }

  return (
    <Animated.View
      entering={mountedRef.current ? undefined : FadeInLeft.delay(200 * indexAnimationMultiplier)}
      style={[styles.itemInput, {
        paddingHorizontal: isTablet ? 30 : 20,
        width: '100%',
      }]}
    >
      <InputGlobal
        value={metrics?.cm?.toString() ?? ''}
        placeholder="Centimeters"
        keyboardType="numeric"
        onChangeText={(value) => onHeightChange(value)}
        width={isTablet ? '80%' : '80%'}
        height={isTablet ? 80 : 50}
        textSize={isTablet ? 30 : 18}
        radius={7}
      />
      <ButtonLinear
        onPress={onToggleSystem}
        colors={['#F36E46', '#FF563D']}
        borderRadius={7}
        text="cm"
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});

export default HeightInput;