import React, { FunctionComponent } from "react";
import { Image, Text, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme";

interface HeaderListSectionCategoryProps {
    title: string;
    image: string;
}

const HeaderListSectionCategory: FunctionComponent<HeaderListSectionCategoryProps> = ({ title, image }) => {

    const { theme } = useTheme();

    return (
        <View style={{
            flexDirection: 'row',
            gap: 10,
            alignItems: 'center',
            padding: 10,
        }}>
            <Image
                source={{ uri: image }}
                style={{ width: 35, height: 35, borderRadius: 25 }}
            />
            <Text
                style={{
                    fontSize: 25,
                    fontFamily: 'BarlowCondensed-Medium',
                    color: theme.textSecondary,
                }}
            >
                {title.toUpperCase()}
            </Text>
        </View>
    );
};

export default HeaderListSectionCategory;
