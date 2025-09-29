import React, { FunctionComponent, useState } from "react";
import { Button, SafeAreaView, StyleSheet, View } from "react-native";
import { useAuth } from "../../hooks/useAuth";
import ProfileInfoItem from "../../components/profile/InfoItem";
import { create } from "zustand";
import { RefreshControl, ScrollView } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import DailyProgress from "../../components/profile/DailyProgress";
import ProgressCategoriesContent from "../../components/profile/ProgressCategoriesContent";
import RecentPlansContent from "../../components/profile/RecentPlansContent";
import useResponsive from "../../hooks/useResponsive";
import { useTheme } from "../../hooks/useTheme";

const Profile: FunctionComponent = () => {

    const { logout } = useAuth();
    const [refreshing, onRefresh] = useState(false);
    const {theme, dark} = useTheme();

    const navigation = useNavigation();

    const { pTop, } = useResponsive();

    return (
        <View style={[styles.container, { paddingTop: pTop, backgroundColor: theme.backgroundUniversal }]}>
            <ProfileInfoItem />
            <View style={[styles.containerStats, {
                backgroundColor: dark ? theme.backgroundSecondary : '#EDEDED',
            }]}>
                <ScrollView
                    // refreshControl={
                    //     <RefreshControl
                    //         refreshing={refreshing}
                    //         onRefresh={onRefresh}
                    //         title="Refreshing"
                    //     />
                    // }
                    contentContainerStyle={styles.subContainerStats}
                    showsVerticalScrollIndicator={false}
                >
                    <DailyProgress />
                    <ProgressCategoriesContent />
                    <RecentPlansContent />
                </ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        gap: 10,
    },
    containerStats: {
        flex: 1,
        borderRadius: 10,
        padding: 10,
    }, 
    subContainerStats: {
        flexGrow: 1,
        gap: 10,
    },
})

export default Profile;
