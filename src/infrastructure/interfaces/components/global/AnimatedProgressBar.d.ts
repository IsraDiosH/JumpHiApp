import { DimensionValue } from "react-native";

export type AnimatedProgressBarProps = {
    progressExpect: number,
    width?: DimensionValue,
    height?: DimensionValue,
    colorsProgress?: string[],
    backgroundColor?: string,
    animationDelay?: number,
    spring?: boolean,
}
