import { DimensionValue, TextInputProps } from "react-native";

export type InputGlobalProps = {
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    multiline?: boolean;
    numberOfLines?: number;
    maxLength?: number;
    radius?: number;
    width?: DimensionValue;
    height?: DimensionValue;
    aling?: 'center' | 'left' | 'right';
    textSize?: number;
    disabled?: boolean;
    style?: any;
    iconName?: string;
    props?: TextInputProps;
}