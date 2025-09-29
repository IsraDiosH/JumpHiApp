import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../screens/home/Home";
import Leaderboard from "../screens/leaderboard/Leaderboard";
import Profile from "../screens/profile/Profile";
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../hooks/useTheme";
import useResponsive from "../hooks/useResponsive";
import Notifications from "../screens/auth/register/Notifications";


const Tab = createBottomTabNavigator();

export const BottomStackNavigator = () => {

    const { dark, theme } = useTheme();
    const { dWidth, pBottom, pTop } = useResponsive();

    return (
        <Tab.Navigator
            initialRouteName="Feed"
            tabBar={({ state, navigation, descriptors, insets }) => {
                return (
                    <View style={{
                        backgroundColor: theme.backgroundUniversal,
                        maxWidth: dWidth,
                        paddingBottom: pBottom,
                        height: 70 + pBottom,
                        ...styles.tabbar,
                    }}>
                        {state.routes.map((route, index) => {

                            const isFocused = state.index === index;
                            let color = isFocused ? theme.primary : theme.neutroGrayLow;
                            let image: ImageSourcePropType | undefined;

                            if (route.name === 'Feed') {
                                image = require('../assets/navigation/home2px.png');
                            } else if (route.name === 'Leaderboard') {
                                image = (require('../assets/navigation/ranknew.png'));
                            } else if (route.name === 'Profile') {
                                image = require('../assets/navigation/Stats.png');
                            }

                            const onPress = () => {
                                const event = navigation.emit({
                                    type: 'tabPress',
                                    target: route.key,
                                    canPreventDefault: true,
                                });
                                console.log('event', event);

                                if (!isFocused && !event.defaultPrevented) {
                                    // The `merge: true` option makes sure that the params inside the tab screen are preserved
                                    navigation.navigate({ name: route.name, merge: true } as never);
                                }
                            };

                            return (
                                <TouchableOpacity
                                    key={`BottomTab-${route.key}`}
                                    onPress={onPress}
                                    style={styles.tab}>
                                    <View style={styles.containerTab}>
                                        <Image
                                            source={image}
                                            style={{ width: 27, height: 30, tintColor: color }}
                                            resizeMode="contain"
                                        />
                                        <Text style={{ color, fontSize: 15, fontFamily: 'BarlowCondensed-Regular' }}>
                                            {
                                                route.name === 'Feed' ? 'Train' :
                                                    route.name === 'Leaderboard' ? 'Rankings' :
                                                        route.name === 'Profile' ? 'Progress' : ''
                                            }
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            )

                        })}
                    </View>
                );
            }}
        >
            <Tab.Screen
                name="Feed"
                component={Home}
                options={{ headerShown: false }}
            />
            <Tab.Screen
                name="Leaderboard"
                options={{ headerShown: false }}
                component={Leaderboard}
                
            />
            <Tab.Screen
                name="Profile"
                options={{ headerShown: false }}
                component={Profile}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tab: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',  // Ocupa toda la altura disponible en la barra
        flex: 1,         // Asegura que cada tab ocupe el espacio disponible
    },
    tabbar: {
        flexDirection: 'row',
        justifyContent: 'space-around', // Espacia los elementos de manera uniforme
        alignItems: 'center',
    },
    containerTab: {
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column', // Asegura que el icono y el texto se apilen verticalmente
        height: '100%',                // Ocupa toda la altura disponible en el tab
        width: '100%',                 // Ocupa todo el espacio disponible en el tab
    }
});
