import React, { FunctionComponent, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChipProps } from "../../../infrastructure/interfaces/components/global/Chip";
import { useTheme } from "../../hooks/useTheme";

const Chip: FunctionComponent<ChipProps> = ({ message, setValue, selected }): React.JSX.Element => {

    const theme = useTheme();

    return (
        <Pressable
            onPress={() => setValue(message)}
            style={{
                width: 'auto',
                height: 40,
                paddingHorizontal: 25,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 7,
                borderWidth: 1,
                backgroundColor: selected === message ? theme.theme?.primary : theme.theme?.backgroundSecondary,   
                borderColor: theme.theme?.primary,
            }}
        >
            <Text
                style={{
                    color: theme.theme?.text,
                    fontSize: 16,
                    fontFamily: 'BarlowCondensed-Regular',
                }}
            >
                {message}
            </Text>
        </Pressable>
    );
};

export default Chip;
