import React, { FunctionComponent } from "react";
import { TouchableOpacity, Text } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import type { ButtonLinearProps } from "../../../infrastructure/interfaces/components/global/ButtonLinear";

const ButtonLinear: FunctionComponent<ButtonLinearProps> = ({
    onPress = () => { },
    text = 'Title',
    textSize = 20,
    colors = ['#F36E46', '#FF563D'],
    width = '80%',
    height = 80,
    borderRadius = 0,
    aling = 'center',
    fontWeight = 'normal',
}) => {
    return (
        <TouchableOpacity
            style={{
                alignSelf: 'center',
                width: width,
                borderRadius: borderRadius,
                height: height,
            }}
            onPress={onPress}
        >
            <LinearGradient
                colors={colors} // Colores del degradado
                start={{ x: 0, y: 0 }} // Punto de inicio del degradado (izquierda superior)
                end={{ x: 1, y: 1 }}
                style={{
                    flex: -1,
                    borderRadius: borderRadius,
                    height: height,
                    justifyContent: aling,
                    alignItems: aling,
                }}
            >
                <Text
                    style={{
                        fontFamily: 'BarlowCondensed-Regular',
                        color: 'white',
                        fontSize: textSize,
                        paddingVertical: 5,
                        textAlign: 'center',
                        fontWeight: fontWeight,
                    }}
                >
                    {text}
                </Text>
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default ButtonLinear;
