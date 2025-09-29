import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import Settings from "../screens/settings/Settings";
import { BottomStackNavigator } from "./BottomStackNavigator";
import CategoriesSections from "../screens/home/CategoriesSections";
import PlanScreen from "../screens/home/PlanScreen";
import VideoZipScreen from "../screens/home/VideoZipScreen";
import Susctiption from "../screens/suscription/suscription";
import Kicks from "../screens/kicks/Kicks";
import KicksDetail from "../screens/kicks/DeatailKicks";
import SettingsOptionView from "../screens/settings/EditSettings";
import EditProfile from "../screens/settings/EditProfile";
import EditStats from "../screens/settings/EditStats";
import MediaScreen from "../screens/media/Media";
import CategoryDetail from "../screens/home/CategoryDetail";

const Stack = createStackNavigator();

export const IndependientStackNavigator = () => {

    return (
        <Stack.Navigator
            initialRouteName="Home"
        >
            <Stack.Screen
                name="Home"
                options={{ headerShown: false }}
                component={BottomStackNavigator}

            />
            <Stack.Screen
                name="SplashScreen"
                component={Settings}
            />

            <Stack.Screen
                name="CategoriesSections"
                options={{
                    headerTitle: 'Categories',
                    headerTitleAlign: 'left',
                    headerBackTitle: 'Back',
                }}
                component={CategoriesSections}
            />
            <Stack.Screen
                name="PlanDetail"
                options={{
                    headerTitle: 'Plan Detail',
                    headerTitleAlign: 'left',
                    headerBackTitle: 'Back',
                }}
                component={PlanScreen}
            />
            <Stack.Screen
                name="VideoZipScreen"
                component={VideoZipScreen}
                options={{
                    headerShown: false,
                    presentation: 'modal',
                    ...TransitionPresets.ModalSlideFromBottomIOS,
                    gestureDirection: 'vertical',
                    gestureResponseDistance: 200,
                    gestureEnabled: true,
                    gestureVelocityImpact: 0.3
                }}
            />
            <Stack.Screen
                name="Subscription"
                component={Susctiption}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Settings"
                component={Settings}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="EditSettings"
                component={SettingsOptionView}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="EditProfile"
                component={EditProfile}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="EditStats"
                component={EditStats}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Kicks"
                component={Kicks}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="KicksDetail"
                component={KicksDetail}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CategoryDetail"
                options={{
                    headerTitle: 'Category Detail',
                    headerTitleAlign: 'left',
                    headerBackTitle: 'Back',
                }}
                component={CategoryDetail}
            />
            <Stack.Screen
                name="Media"
                component={MediaScreen}
                options={{ headerShown: false }}
            />

        </Stack.Navigator>
    );
}