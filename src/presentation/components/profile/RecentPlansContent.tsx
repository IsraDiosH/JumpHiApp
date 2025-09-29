import React, { FunctionComponent, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Divider } from "react-native-paper";
import useResponsive from "../../hooks/useResponsive";
import { RecentPlanType } from "../../../infrastructure/interfaces/components/profile/RecentPlant";
import CardCustom from "../global/CardCusto";
import LoadingView from "../global/LoagindView";
import { GetRecentPlans } from "../../../actions/profile/userinfo";
import ItemRecentPlan from "./ItemRecentPlan";
import { useTheme } from "../../hooks/useTheme";
import LoadingScreen from "../global/LoadingScreen";




const RecentPlansContent: FunctionComponent = () => {

    const [loading, setLoading] = useState<boolean>(true);
    const [plans, setPlans] = useState<RecentPlanType[] | null>();

    const { isTablet } = useResponsive();

    const {theme} = useTheme();

     useEffect(() => {
         (async () => {
             setLoading(true);
             const response = await GetRecentPlans();
             if (response.status === 200) {
                 setPlans(response.data);
                 setLoading(false);
             }
         })();
     }, []);

    return (
        <CardCustom
            width={'99%'}
            height={'auto'}
            backgroundColor={theme.backgroundUniversal}
            style={{
                padding:10,
                alingSelf:'center',
                borderRadius: 10,
            }}
        >
            <Text style={[styles.title, {
                fontSize: isTablet ? 46 : 26,
                color: theme.text,
            }]}>
                {
                    loading && 'Loading your current plans...'
                }
                {
                    !loading && plans?.length === 0 && 'Your current plans will appear here'
                }
                {
                    !loading && plans.length > 0 && `Your current plans`
                }
            </Text>
            <Divider />
            <View style={styles.containerPlans}>
                {
                    loading && <LoadingScreen />
                }
                {
                    !loading && (
                        plans?.map((plan, index) => (
                            <ItemRecentPlan
                                key={index}
                                plan={plan}
                            />
                        ))
                    )
                }
            </View>
        </CardCustom>
    );
};

const styles = StyleSheet.create({
    title: {
        textAlign: 'center',
        fontFamily: 'BarlowCondensed-Medium',
        marginBottom: 10,
    },
    containerPlans: {
        justifyContent: 'center',
        alignItems: 'center',
    }
})

export default RecentPlansContent;
