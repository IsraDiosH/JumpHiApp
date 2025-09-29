import React, { FunctionComponent } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import TitleCreator from "../../../components/global/TitleCreator";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { useNavigation } from "@react-navigation/native";
import useResponsive from "../../../hooks/useResponsive";
import useAuthStore from "../../../store/useAuth";
import PositionSelector from "../../../components/auth/PositionSelector";

const Position: FunctionComponent = () => {

    const navigation = useNavigation();
    const { isTablet } = useResponsive();
    const positionPreferred = useAuthStore(state => state.register?.positionPreferred);

    const handleNavigation = () => {
        if (!positionPreferred) {
            Alert.alert('Please select your position');
            return;
        }
        navigation.navigate('Teams' as never)
    }

    return (
        <ScrollView 
            contentContainerStyle={styles.container}
            bounces={false}
        >
            <TitleCreator
                title="Choose your position"
                titleColor='#fff'
                titleSize={isTablet ? 70 : 40}
            />
            <PositionSelector />
            <View style={styles.containerButton}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={handleNavigation}
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    containerButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default Position;
