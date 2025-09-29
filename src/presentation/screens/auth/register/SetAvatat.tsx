import React, { FunctionComponent } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import SelectAvatar from "../../../components/auth/SelectAvatar";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../hooks/useTheme";
import useAuthStore from "../../../store/useAuth";

const SetAvatat: FunctionComponent = (): React.JSX.Element => {

    const navigation = useNavigation();
    const theme = useTheme();

    const setDataRegister = useAuthStore(state => state.setRegisterState);
    const imageState = useAuthStore(state => state.register.image);

    const hanleNavigate = () => {
        if (!imageState) {
            Alert.alert('Error', 'Please select an image');
            return;
        }
        navigation.navigate('Welcome' as never);
    }

    return (
        <View style={styles.container}>
            <View>
                <Text
                    style={{
                        color: theme.dark ? '#fff' : '#000',
                        textAlign: 'center',
                        fontSize: 30,
                        fontFamily: 'BarlowCondensed-Regular',
                        padding: 10,
                    }}
                >
                    Select picture or avatar
                </Text>
            </View>
            <View style={{ flex: 9 }}>
                <SelectAvatar
                    setImageProfile={(imageUri) => {
                        if (imageUri) {
                            setDataRegister({ image: {
                                uri: imageUri!,
                                type: 'image/png',
                                name: imageUri!.split('/').pop()! ,
                            } })
                        } else {
                            setDataRegister({ image: undefined });
                        }
                    }}
                />
            </View>
            <View style={styles.containerButton}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={'80%'}
                    aling="center"
                    height={55}
                    textSize={25}
                    onPress={hanleNavigate}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerButton: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
});

export default SetAvatat;
