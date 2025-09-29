export type TitleCreatorProps = {
    title: string,
    subtitle?: string,
    titleSize?: number,
    subtitleSize?: number,
    titleColor?: string,
    subtitleColor?: string,
    titleFont?: string,
    subtitleFont?: string,
    titleAlign?: TextProps['alignmentBaseline'],
    subtitleAlign?: TextProps['alignmentBaseline'],
    pHorizontal?: number,
}