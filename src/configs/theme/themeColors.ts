import { ThemeJumpType } from "../../infrastructure/interfaces/theme/theme";

const themeColors: ThemeJumpType = {
    colors: {
        light: {
            primary: '#FF6233',
            secondaryBlue: '#0096FF',
            secondaryYellow: '#FFC733',
            neutroGrayLow: '#a0a0a0',
            neutroGrayMedium: '#A6A6A6',
            neutroGrayHigh: '#1C1C1E',
            white: '#FFFFFF',
            black: '#000000',
            background: '#fff',
            backgroundSecondary: '#FFF',
            card: '#FFFFFF',
            text: '#000000',
            textSecondary: '#979797',
            backgroundUniversal: '#F3F1F1'
        },
        dark: {
            primary: '#FF6233',
            secondaryBlue: '#FF563D',
            secondaryYellow: '#FFD700',
            neutroGrayLow: '#a0a0a0',
            neutroGrayMedium: '#E0E0E0',
            neutroGrayHigh: '#BDBDBD',
            white: '#FFFFFF',
            black: '#000000',
            background: '#000',
            backgroundSecondary: '#333',
            card: '#FFFFFF',
            text: '#FFFFFF',
            textSecondary: '#D5D5D5',
            backgroundUniversal: '#131313'
        }
    }
}

const darkTheme = {
    ...themeColors.colors.dark
}

const lightTheme = {
    ...themeColors.colors.light
}

export { themeColors, darkTheme, lightTheme };