import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Switch} from "react-native-paper";
import Ant from "react-native-vector-icons/AntDesign";
import useResponsive from "../../hooks/useResponsive";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../hooks/useTheme";

const SettingsOptionView: React.FC = () => {
    
    const { isTablet } = useResponsive();
    const navigation = useNavigation();
    const {theme} = useTheme();

    const OptionMenuItem = ({
        title,
        onPress,
    }: {
        title: string;
        onPress?: () => void;
    }) => {
        return (
            <TouchableOpacity onPress={onPress} style={styles.optionMenuItem}>
                <Text style={[styles.optionMenuText, { fontSize: isTablet ? 28 : 18, color: theme.text }]}>
                    {title}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.backgroundUniversal }]}>
            <ScrollView>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton}   onPress={() => navigation.goBack()}>
                        <Ant size={25} name="left" color={theme.text} />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, { fontSize: isTablet ? 60 : 36 , color: theme.text}]}>
                        Settings
                    </Text>
                </View>

                {/* Options */}
                <View style={styles.optionsContainer}>
                    <OptionMenuItem title="Edit profile"  />
                    <OptionMenuItem title="Set your training goals" />
                    <View style={styles.switchContainer}>
                        <Text style={[styles.optionMenuText, { fontSize: isTablet ? 28 : 18,color:theme.text }]}>
                            Camera thumbnail in video
                        </Text>
                        <Switch color="#F06F49" value={false} />
                    </View>
                    <OptionMenuItem title="Delete Account" />
                    <OptionMenuItem title="Premium Access" onPress={() => navigation.navigate('Subscription' as never)} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 24,
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    backButton: {
        paddingVertical: 16,
        paddingHorizontal: 4,
    },
    headerTitle: {
        fontFamily: "BarlowCondensed-Regular",
        lineHeight: 37,
        marginLeft: 1,
        fontWeight: "500",
    },
    optionsContainer: {
        gap: 12,
    },
    optionMenuItem: {
        padding: 12,
    },
    optionMenuText: {
        fontFamily: "BarlowCondensed-Regular",
    },
    switchContainer: {
        padding: 12,
        flexDirection: "row",
        justifyContent: "space-between",
    },
});

export default SettingsOptionView;