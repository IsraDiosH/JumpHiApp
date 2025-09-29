export type ThemeProviderProps = {
    children: React.ReactNode;
}

export type PalleteColorsType = {
    primary: string;
    secondaryBlue: string;
    secondaryYellow: string;
    neutroGrayLow: string;
    neutroGrayMedium: string;
    neutroGrayHigh: string;
    white: string;
    black: string;
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    backgroundSecondary: string;
    backgroundUniversal: string;
}

export type ThemeJumpType = {
    colors: {
        light: PalleteColorsType,
        dark: PalleteColorsType
    }
}

export type Theme = {
    primary: string;
    secondaryBlue: string;
    secondaryYellow: string;
    neutroGrayLow: string;
    neutroGrayMedium: string;
    neutroGrayHigh: string;
    white: string;
    black: string;
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    backgroundSecondary: string;
    backgroundUniversal: string;
}

export type themeType = 'dark' | 'light' | 'system';

export type ThemeContextType = {
    dark: boolean;
    theme: Theme;
    setThemeUser: (theme: themeType) => void;
}