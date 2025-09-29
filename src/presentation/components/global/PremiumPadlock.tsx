import React, { FunctionComponent } from "react";
import { View } from "react-native";
import FastImage from "react-native-fast-image";

const PremiumPadlock: FunctionComponent = () => {
    return (
        <FastImage
            source={require('../../assets/icons/candado.png')}
            style={{ width: 20, height: 20, position: 'absolute', top: 10, right: 10 }}
        />
    );
};

export default PremiumPadlock;
