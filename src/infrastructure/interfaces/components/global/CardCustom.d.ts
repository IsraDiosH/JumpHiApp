export type CardCustomProps = {
    children: React.ReactNode;
    width?: number | string;
    height?: number | string;
    borderWith?: number;
    style?: [];
    backgroundColor?: string;
    touchable?: boolean;
    onPress?: () => void;
}