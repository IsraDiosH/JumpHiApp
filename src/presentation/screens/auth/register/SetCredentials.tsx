import { useNavigation } from "@react-navigation/native";
import React, { FunctionComponent, useState, useMemo } from "react";
import { Alert, Button, Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import useResponsive from "../../../hooks/useResponsive";
import InputGlobal from "../../../components/global/InputGlobal";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import DatePicker from "react-native-date-picker";
import ButtonLinear from "../../../components/global/ButtonLinear";
import Chip from "../../../components/global/Chip";
import { useTheme } from "../../../hooks/useTheme";
import { generalDataRegister } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";
import { useAuth } from "../../../hooks/useAuth";
import useAuthStore from "../../../store/useAuth";

const SetCredentials: FunctionComponent = (): React.JSX.Element => {


    const shortYears = (year: number) => {
        const original = new Date().getFullYear();

        return new Date(original - year, 0, 1);
    }

    const existentEmail = useAuthStore(state => state.register.email);
    const existentName = useAuthStore(state => state.register.name);

    const [generalData, setGeneralData] = useState<generalDataRegister>({
        name: existentName ? existentName : '',
        username: '',
        birthdate: shortYears(4),
        birthdayCheck: false,
        pronoun: '',
        ima: '',
    });
    const [open, setOpen] = useState(false);
    const navigation = useNavigation();
    const { dWidth, isTablet } = useResponsive();
    const { theme, setTheme } = useTheme();
    const { checkExistUsername } = useAuth();
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const listIAM = useMemo(() => {
        return [
            {
                name: 'Athlete',
                value: 'Athlete',
            },
            {
                name: 'Coach',
                value: 'Coach',
            },
            {
                name: 'Trainer',
                value: 'Trainer',
            }
        ]
    }, []);

    const pronums = useMemo(() => {
        return [
            { selected: false, name: 'He/Him' },
            { selected: false, name: 'She/Her' },
            //{ selected: false, name: 'Customize' },
        ]
    }, []);

    const handleNavigation = async () => {

        if (!generalData.name || !generalData.username || !generalData.ima || !generalData.pronoun) {
            return Alert.alert('Error', 'All fields are required');
        }

        if (!generalData.birthdayCheck) {
            return Alert.alert('Error', 'You must be 13 years old to use JumpHi. Ask your parents for permission to register');
        }

        if (generalData.username.split(' ').length > 1) {
            return Alert.alert('Oh no!', 'Username cannot contain spaces.')
        }

        const existUsername = await checkExistUsername(generalData.username);
        if (existUsername.data?.exist) {
            Alert.alert('Hey bro!', 'The username already registered, try to login');
            return
        } else if (existUsername.data?.error) {
            Alert.alert('Sorry', 'I cant verify the username, try again later');
            return
        }

        setRegisterData({
            username: generalData.username.trim(),
            name: generalData.name.trim(),
            ima: generalData.ima.trim(),
            pronum: generalData.pronoun.trim(),
            birthday: generalData.birthdate,
            parentsPermission: generalData.birthdayCheck,
            birthdayCheck: true,
        });

        navigation.navigate('Avatar' as never)
    }

    return (
        <KeyboardAwareScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            enableOnAndroid={true}
        >
            <DatePicker
                modal
                mode="date"
                maximumDate={shortYears(4)}
                minimumDate={new Date(1900, 0, 1)}
                open={open}
                date={shortYears(4)}
                onConfirm={(date) => {
                    setOpen(false)
                    setGeneralData(prev => ({
                        ...prev,
                        birthdate: date,
                        birthdayCheck: date.getFullYear() <= new Date().getFullYear() - 13 ? true : false
                    }))
                }}
                onCancel={() => {
                    setOpen(false)
                }}
            />
            <View style={styles.imageContainer}>
                <Image
                    source={require('../../../assets/newlogo.png')}
                    style={{
                        width: isTablet ? 150 : 75,
                        height: isTablet ? 150 : 75,
                    }}
                    resizeMode="contain"
                />
                <Text
                    style={{
                        textAlign: 'center',
                        fontFamily: 'BarlowCondensed-Regular',
                        fontSize: isTablet ? 30 : 20,
                        color: theme?.text,
                    }}>
                    Very well, let´s create your profile
                </Text>
            </View>
            <View style={styles.formContainer}>
                <View>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            fontSize: isTablet ? 30 : 15,
                            color: theme?.text,
                            marginBottom: 5,
                        }}
                    >
                        Name
                    </Text>
                    <InputGlobal
                        width={'100%'}
                        height={55}
                        value={generalData.name || existentName}
                        onChangeText={text => setGeneralData(prev => ({ ...prev, name: text }))}
                        placeholder="Enter your name"
                        autoCapitalize="none"
                        props={{
                            autoComplete: 'name',
                            autoCorrect: false,
                        }}
                    />
                </View>
                <View>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            fontSize: isTablet ? 30 : 15,
                            color: theme?.text,
                            marginBottom: 5,
                        }}
                    >
                        Username
                    </Text>
                    <InputGlobal
                        width={'100%'}
                        height={55}
                        value={generalData.username}
                        onChangeText={text => setGeneralData(prev => ({ ...prev, username: text }))}
                        placeholder="Enter your username"
                        props={{
                            autoComplete: 'username',
                            autoCorrect: false,
                            autoCapitalize: 'none',
                            spellCheck: false,
                        }}
                    />
                </View>
                <View>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            fontSize: isTablet ? 30 : 15,
                            color: theme?.text,
                            marginBottom: 5,
                        }}
                    >
                        Birthdate
                    </Text>
                    <Pressable
                        style={[styles.Presable, {
                            backgroundColor: theme?.backgroundSecondary,
                        }]}
                        onPress={() => setOpen(true)}
                    >
                        <Text style={[styles.textDate, {
                            color: theme?.text,
                            fontSize: isTablet ? 45 : 25,
                        }]}>
                            {generalData.birthdate.toDateString()}
                        </Text>
                    </Pressable>
                </View>
                <View>
                    {
                        !generalData.birthdayCheck &&
                        <View
                            style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <Text style={styles.disclaimer}>
                                You must be 13 years old to use JumpHi. Ask your parents for permission to register.
                                Your age will be used to personalize your content.
                            </Text>
                            <Switch
                                trackColor={{ false: theme?.primary, true: theme?.primary }}
                                value={generalData.birthdayCheck}
                                onValueChange={() => setGeneralData(prev => ({ ...prev, birthdayCheck: !prev.birthdayCheck }))}
                            />
                        </View>
                    }
                </View>
                <View>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            fontSize: isTablet ? 30 : 15,
                            color: theme?.text,
                            marginBottom: 5,
                        }}
                    >
                        I'm a ...
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {
                            listIAM.map((item, index) => (
                                <Chip
                                    key={index}
                                    message={item.value}
                                    selected={generalData.ima}
                                    setValue={(iam) => setGeneralData(prev => ({ ...prev, ima: iam }))}
                                />
                            ))
                        }
                    </View>
                </View>
                <View>
                    <Text
                        style={{
                            fontFamily: 'BarlowCondensed-Regular',
                            fontSize: isTablet ? 30 : 15,
                            color: theme?.text,
                            marginBottom: 5,
                        }}
                    >
                        My pronouns are ..
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                        {
                            pronums.map((item, index) => (
                                <Chip
                                    key={index}
                                    message={item.name}
                                    selected={generalData.pronoun}
                                    setValue={(name) => setGeneralData(prev => ({ ...prev, pronoun: name }))}
                                />
                            ))
                        }
                    </View>
                </View>
            </View>
            <View style={styles.ContainerButton}>
                <ButtonLinear
                    onPress={handleNavigation}
                    text="Continue"
                    width={dWidth * 0.8}
                    height={60}
                    borderRadius={5}
                    textSize={20}
                />
            </View>
        </KeyboardAwareScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
    },
    formContainer: {
        flex: 9,
        gap: 5,
        padding: 20,
    },
    Presable: {
        width: '100%',
        height: 50,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#F06F49',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textDate: {
        fontFamily: 'BarlowCondensed-Regular',
        textAlign: 'center',
    },
    ContainerButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
    },
    disclaimer: {
        textAlign: 'center',
        fontFamily: 'BarlowCondensed-Regular',
        fontSize: 15,
        color: '#F06F49',
        padding: 10,
    }
});

export default SetCredentials;
