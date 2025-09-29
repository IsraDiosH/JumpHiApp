import React, { FunctionComponent } from "react";
import { FlexAlignType, Text } from "react-native";
import { StyleSheet, View } from "react-native";
import useResponsive from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";
import { TextProps } from "react-native-svg";
import { TitleCreatorProps } from "../../../infrastructure/interfaces/components/global/TitleCreator";

const TitleCreator: FunctionComponent<TitleCreatorProps> = ({
    title,
    subtitle,
    titleSize,
    subtitleSize = 15,
    titleColor = 'black',
    pHorizontal = 0,
    subtitleColor = 'black',
    titleFont = 'BarlowCondensed-Regular',
    subtitleFont = 'BarlowCondensed-Regular',
    titleAlign = 'center',
    subtitleAlign = 'center',
}) => {

    const { isTablet } = useResponsive();
    const theme = useTheme();

    return (
        <View style={styles.containerInfo}>
            <Text style={[styles.textGeneralTitle, {
                fontSize: titleSize ? titleSize : isTablet ? 60 : 33,
                color: theme.dark ? '#fff' : titleColor ? titleColor : '#545454',
                paddingHorizontal: pHorizontal
            }]}>
                {title}
            </Text>
            {
                subtitle && (
                    <Text style={[styles.textGeneral, {
                        fontSize: isTablet ? 40 : 20,
                        color: theme.dark ? '#fff' : subtitleColor ? subtitleColor : '#545454',
                        maxWidth: isTablet ? 750 : 400,
                    }]}>
                        {subtitle}
                    </Text>
                )
            }
        </View>
    );
};

const styles = StyleSheet.create({
    containerInfo: {
        width: '100%',
        height: 'auto',
        alignItems: 'center',
    },
    textGeneralTitle: {
        fontFamily: 'BarlowCondensed-Medium',
        textAlign: 'center',
    },
    textGeneral: {
        fontFamily: 'BarlowCondensed-Regular',
        textAlign: 'center',
    },
})

export default TitleCreator;
