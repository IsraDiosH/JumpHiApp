import React, { FunctionComponent } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInLeft } from "react-native-reanimated";
import InputGlobal from "../global/InputGlobal";
import ButtonLinear from "../global/ButtonLinear";
import useResponsive from "../../hooks/useResponsive";
import type { InputItemType } from "../../../infrastructure/interfaces/components/register/registerInterfaces";
import useAuthStore from "../../store/useAuth";


const MetricsInput: FunctionComponent<InputItemType> = ({
    placeholder,
    keyboardType,
    onChangeText,
    width,
    handleDone,
    widthContainer,
    indicatorWidth,
    indicator,
    indexAnimationMultiplier = 1,
    setMetricSystem,
    mountedRef
}) => {

    const { isTablet } = useResponsive();
    const metrics = useAuthStore(state => state.register?.metrics);

    //console.log(metrics);

    return (
        <Animated.View
            entering={ mountedRef.current ? undefined : FadeInLeft.delay(200 * indexAnimationMultiplier)}
            style={[styles.itemInput, {
                paddingHorizontal: isTablet ? 30 : 20,
                width: widthContainer,
            }]}>
            <InputGlobal
                value={metrics?.[indicator] ?? ''}
                placeholder={placeholder}
                keyboardType={keyboardType}
                onChangeText={onChangeText ? (text) => onChangeText(text) :  undefined}
                width={width}
                height={isTablet ? 80 : 50}
                textSize={isTablet ? 30 : 18}
                radius={7}
                props={{
                    returnKeyLabel: 'Done',
                    returnKeyType: 'done',
                    onSubmitEditing: handleDone
                }}
            />
            <ButtonLinear
                onPress={setMetricSystem}
                colors={['#F36E46', '#FF563D']}
                borderRadius={7}
                text={indicator}
                width={indicatorWidth}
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
})

export default MetricsInput;
