import React, { FunctionComponent } from "react";
import { Alert, StyleSheet, View } from "react-native";
import BouncyCheckboxGroup, {
    CheckboxButton,
} from "react-native-bouncy-checkbox-group";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import ButtonLinear from "../../../components/global/ButtonLinear";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeIn } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";

const HearAbout: FunctionComponent = () => {

    const navigation = useNavigation();
    const { isTablet } = useResponsive();
    const theme = useTheme();
    const journey = useAuthStore(state => state.register.journey);
    const setDataRegister = useAuthStore(state => state.setRegisterState);

    const itemsSelection: CheckboxButton[] = [
        {
            id: '1',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'TikTok',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '2',
            fillColor: '#FF563D',
            text: 'YouTube',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '3',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'Instagram',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '4',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'Facebook',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '5',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'Friends / Family / Coach',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '6',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'AppStore Search',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        },
        {
            id: '7',
            fillColor: '#FF563D',
            unFillColor: theme.dark ? '#000' : '#fff',
            iconStyle: { borderWidth: 1, borderColor: theme.dark ? '#fff' : '#545454', borderRadius: 7 },
            text: 'Other',
            textContainerStyle: { width: '100%', height: isTablet ? 50 : 30 },
            textStyle: [styles.textStyleList, {
                color: theme.dark ? '#fff' : '#545454',
                fontSize: isTablet ? 40 : 18,
            }],
        }
    ]

    const handleSetJourney = (journeyComponent: string) => {
        if (journeyComponent === journey) {
            setDataRegister({ journey: undefined });
            return;
        }
        setDataRegister({ journey: journeyComponent });
    }

    const handleNavigate = () => {
        if (!journey) {
            Alert.alert('Error', 'Please select an option');
            return;
        }

        navigation.navigate('Metrics' as never);
    }

    const initialIndex = itemsSelection.findIndex((item) => item.text === journey!);

    return (
        <View style={[styles.container, {
            backgroundColor: theme.dark ? '#000' : '#fff',

        }]}>
            <TitleCreator
                title="Where did you hear about the app?"
            />
            <Animated.View
                entering={FadeIn.duration(500).delay(100)}
                style={[styles.containerContent, { paddingHorizontal: isTablet ? 40 : 20 }]}>
                <BouncyCheckboxGroup
                    initial={(initialIndex + 1).toString()}
                    data={itemsSelection }
                    style={[styles.listComponent, { gap: isTablet ? 20 : 10 }]}
                    onChange={(selectedItem: CheckboxButton) => handleSetJourney(selectedItem.text!)}
                />
            </Animated.View>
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
        flex: 4,
        marginTop: 20,
    },
    containerButton: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    listComponent: {
        flex: 1,
        flexDirection: 'column',
    },
    textStyleList: {
        width: '100%',
        height: '100%',
        fontFamily: 'BarlowCondensed-Regular',
        textDecorationLine: 'none',
    }
});

export default HearAbout;
