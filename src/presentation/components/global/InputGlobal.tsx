import React, { FunctionComponent, useState } from "react";
import { TextInput, TextInputProps, TextStyle, View } from "react-native";
import type { InputGlobalProps } from "../../../infrastructure/interfaces/components/global/InputGlobal";
import { useTheme } from "../../hooks/useTheme";

const InputGlobal: FunctionComponent<InputGlobalProps> = ({
    placeholder = 'Type here',
    value = '',
    onChangeText = () => { },
    secureTextEntry = false,
    keyboardType = 'default',
    autoCapitalize = 'none',
    multiline = false,
    numberOfLines = 1,
    maxLength = 100,
    radius = 5,
    width = '80%',
    height = 40,
    aling = 'left',
    textSize = 20,
    disabled = false,
    style,
    iconName,
    ...props
}) => {

    const [isFocused, setIsFocused] = useState(false);

    const theme = useTheme();

    return (
        <TextInput
            {...props}
            editable={!disabled}
            placeholder={placeholder}
            placeholderTextColor={theme.theme?.text}
            value={value || undefined}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            multiline={multiline}
            numberOfLines={numberOfLines}
            maxLength={maxLength}
            cursorColor={'#FF563D'}
            selectionColor={'#FF563D'}
            inlineImageLeft="search_icon"
            style={[
                {
                    borderWidth: 1,
                    borderColor: isFocused ? '#FF563D' : '#F36E46',
                    padding: 10,
                    width: width,
                    height: height,
                    fontSize: textSize,
                    borderRadius: radius,
                    backgroundColor: theme.theme?.backgroundSecondary,
                    color: theme.theme?.text,
                    textAlign: aling,
                    fontFamily: 'BarlowCondensed-Regular',
                },
                style,
            ]}
        />
    );
};

export default InputGlobal;
