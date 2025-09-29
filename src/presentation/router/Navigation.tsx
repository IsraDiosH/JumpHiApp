import 'react-native-gesture-handler'; // change to nav container
import { NavigationContainer, NavigationIndependentTree } from "@react-navigation/native";
import { FunctionComponent, useEffect } from "react";
import { useAuth } from '../hooks/useAuth';
import { AuthStackNavigation } from './AuthStackNavigation';
import { IndependientStackNavigator } from './IndependientStackNavigator';


export const Navigation: FunctionComponent = (): React.JSX.Element => {

    const { isAuth, silentLogin } = useAuth();

    console.log('isAuth', isAuth);

    useEffect(() => {
        (async () => {
            //se evalua como falso porque el valor inicial es null y cuando un usuario 
            //actualice la app a la ultima version, el valor de isAuth sera null
            //dado que el valor en la version anterior no existia.
            if (!isAuth) {
                await silentLogin();
            }
            console.log('isAuth', isAuth);
        })();
    }, []);

    return (
        <NavigationContainer>
            <NavigationIndependentTree>
                {
                    isAuth && <IndependientStackNavigator />
                }

                {
                    !isAuth && <AuthStackNavigation />
                }
            </NavigationIndependentTree>
        </NavigationContainer>
    );
}