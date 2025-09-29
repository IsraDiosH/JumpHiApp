import React, { FunctionComponent } from "react";
import { ActivityIndicator, View } from "react-native";
import { useTheme } from "../../hooks/useTheme";

const LoadingScreen: FunctionComponent = () => {

    const { theme: { background, primary, backgroundSecondary, backgroundUniversal } } = useTheme();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: backgroundUniversal }}>
            <ActivityIndicator size="large" color={primary} />
        </View>
    );
};

export default LoadingScreen;
