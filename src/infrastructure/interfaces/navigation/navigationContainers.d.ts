import { NavigationRoute, ParamListBase } from "@react-navigation/native";

export type NavigationContainerState = Readonly<Readonly<{
    key: string;
    index: number;
    routeNames: string[];
    history?: unknown[];
    routes: NavigationRoute<ParamListBase, string>[];
    type: string;
    stale: false;
}>> | undefined