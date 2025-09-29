import { DimensionValue, StyleSheetProperties } from "react-native";

export type ButtonLinearProps = {
    onPress?: () => void;
    text?: string;
    colors?: string[];
    width?: DimensionValue;
    height?: DimensionValue;
    borderRadius?: number;
    aling?: 'center' | 'flex-start' | 'flex-end';
    textSize?: number;
    fontWeight?: StyleSheetProperties['fontWeight'];
}