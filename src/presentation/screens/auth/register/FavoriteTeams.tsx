import React, { FunctionComponent } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import TitleCreator from "../../../components/global/TitleCreator";
import ButtonLinear from "../../../components/global/ButtonLinear";
import useResponsive from "../../../hooks/useResponsive";
import PagerNBATeams from "../../../components/auth/PagerNBATeams";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";
import { useTheme } from "../../../hooks/useTheme";

const FavoriteTeams: FunctionComponent = () => {

    const { isTablet } = useResponsive();
    const navigation = useNavigation();
    const teamsLiked = useAuthStore(state => state.register?.teamsLiked);
    const theme = useTheme();

    const handleNavigate = () => {

        if (!teamsLiked || teamsLiked.length === 0) {
            Alert.alert('Please select at least one team');
            return;
        }

        navigation.navigate('UltimateGoal' as never)
    }

    return (
        <View style={[styles.container, {
            backgroundColor: theme.theme.background
        }]}>
            <TitleCreator
                title="What are your favorite NBA teams?"
            />           
            <PagerNBATeams /> 
            <View style={styles.containerButton}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={handleNavigate}
                />
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerContent: {
        flex: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerButton: {
        flex: 2,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
});

export default FavoriteTeams;
