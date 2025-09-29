import { DimensionValue } from "react-native";

export type InputType = {
    placeholder: string,
    keyboardType: "numeric" | "default" | "email-address" | "phone-pad" | undefined,
    onChangeText?: (text: string) => void,
    disabled: boolean,
    value?: string,
}

export type MetricsInputType = Omit<InputType, 'disabled'> & {
    indicator: string,
}

export type metricSystem = 'imperial' | 'metric';

export type InputItemType = Omit<InputType, 'disabled'> & {
    width: DimensionValue,
    widthContainer?: DimensionValue,
    indicator: string,
    indicatorWidth?: DimensionValue,
    indexAnimationMultiplier?: number,
    mountedRef: any,
    handleDone: () => void,
    setMetricSystem: () => void,
}

export interface PositionItem {
    id: number;
    name: string;
    label: string;
    image: any;
}

export interface PositionSelectorProps {
    item: PositionItem;
}

export interface PagerTeamListProps {
    animateScale: any;
    NBA_TEAMS: Array<Team>;
    functionSelectTeam: (team: Team) => void;
}

export type ItemType = {
    label: string,
    photo: ImageSourcePropType
}

export interface ItemPropsInterface {
    onPress: () => void;
    item: ItemType
}

export type TrainTimeType = {
    id: number;
    time: string;
    value: number;
    title: string;
}

export type WeekItemProps = {
    onPress: () => void;
    item: any;
    dayExist: boolean;
}

export type TrainEquipment = {
    id: number;
    value: string;
    title: string;
    image: ImageSourcePropType
}

export type credentialsGeneral = {
    email: string,
    password: string,
    confirmPassword: string,
}

export type generalDataRegister = {
    name: string,
    username: string,
    birthdate: Date,
    birthdayCheck: boolean,
    ima: string,
    pronoun: string,
}