import { DarkTheme } from "@react-navigation/native";
import { useContext } from "react";
import { useColorScheme } from "react-native"
import { ThemeContext } from "../../infrastructure/contexts/ThemeContext";

/**
 * Hook para manejar el tema de la aplicación
 * @returns 
 */

export const useTheme = () => {

    const theme = useContext(ThemeContext);
    
    return {
        dark: theme?.dark,
        theme: theme!.theme,
        setTheme: theme?.setThemeUser
    }
}