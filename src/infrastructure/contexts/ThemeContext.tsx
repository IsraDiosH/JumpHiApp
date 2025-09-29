import { createContext, FunctionComponent, useCallback, useEffect, useMemo, useState } from "react";
import { useTheme } from "../../presentation/hooks/useTheme";
import type { ThemeContextType, ThemeProviderProps, themeType } from "../interfaces/theme/theme";
import { themeColors, darkTheme, lightTheme } from "../../configs/theme/themeColors";
import { useColorScheme } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = 'THEME_ACTUAL';

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const ThemeProvider: FunctionComponent<ThemeProviderProps> = ({ children }) => {

    const colorScheme = useColorScheme();
    const [theme, setTheme] = useState(lightTheme);

    useEffect(() => {
        (async () => {
            const themeStored = await AsyncStorage.getItem(THEME_KEY);
            console.log(themeStored);

            if ((themeStored !== null) && (themeStored !== 'system')) {
                setTheme(themeStored === 'dark' ? darkTheme : lightTheme);
            } else {
                setTheme(colorScheme === 'dark' ? darkTheme : lightTheme);
            }

        })();
    }, [colorScheme])

    const setThemeUser = useCallback(async (theme: themeType) => {
        try {
            await AsyncStorage.setItem(THEME_KEY, theme);
            const themeSaved = await AsyncStorage.getItem(THEME_KEY);
            //lo dejo con swith por si se quiere agregar mas temas
            //sera mas facil, aunque el rendimiento no es el mejor
            switch (themeSaved) {
                case 'dark':
                    setTheme(darkTheme);
                    console.log('dark en witch');
                    break;
                case 'light':
                    setTheme(lightTheme);
                    console.log('light en witch');
                    break;
                default:
                    setTheme(colorScheme === 'dark' ? darkTheme : lightTheme);
                    console.log('default en witch');
                    break;
            }
        } catch (error) {
            console.log(error);
        }
    }, [])

    const isDark = useMemo(() => theme === darkTheme, [theme]);

    return (
        <ThemeContext.Provider value={{
            dark: isDark,
            setThemeUser: setThemeUser,
            theme: theme
        }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;