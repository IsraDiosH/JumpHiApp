import React, { FunctionComponent } from "react";
import { Pressable, Text, View } from "react-native";
import { useTheme } from "../../hooks/useTheme";

interface MoreContentProps {
    onPress: () => void;
    message?: string;
}

const MoreContent: FunctionComponent<MoreContentProps> = ({ onPress, message }) => {

    const { theme } = useTheme();

    return (
        <Pressable 
            onPress={onPress}
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
        >
            <Text 
                style={{
                    color: theme.textSecondary,
                    fontSize: 14,
                    textDecorationLine: 'underline',
                }}
            >
                {
                    message || 'See more'
                }
            </Text>
        </Pressable>
    );
};

export default MoreContent;
