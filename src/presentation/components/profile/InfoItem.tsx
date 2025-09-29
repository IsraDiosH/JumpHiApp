import { FunctionComponent, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Avatar, Divider } from 'react-native-paper';
import useResponsive from '../../hooks/useResponsive';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import { GetInforUser } from '../../../actions/profile/userinfo';
import { UserInfo } from '../../../infrastructure/interfaces/https/user';
import LoadingView from '../global/LoagindView';
import { useTheme } from '../../hooks/useTheme';
import FastImage from 'react-native-fast-image';
import { BoltIcon } from 'lucide-react-native';

const ProfileInfoItem: FunctionComponent = () => {
    const { isTablet } = useResponsive();
    const navigation = useNavigation();
    const { logout, sesionInfo } = useAuth();
    const [loading, setLoading] = useState<boolean>(true);
    const [user, setInforUser] = useState<UserInfo>();

    const { theme } = useTheme();

    const HandleGoSettingsScreen = () => {
        navigation.navigate('Settings' as never);
    }


    const ButtonConfig = () => {
        return (
            <TouchableOpacity
                onPress={HandleGoSettingsScreen}
                // onPress={logout}
                style={styles.buttonConfig}>
                <BoltIcon size={30} color={theme.text} />
            </TouchableOpacity>
        )
    };

    useEffect(() => {
        (async () => {
            setLoading(true);
            const response = await GetInforUser(sesionInfo.idUser!);
            if (response.status === 200) {
                setInforUser(response.data);
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return <LoadingView />;
    }

    const ProItem = () => (
        <View style={styles.proItem}>
           <FastImage 
             source={require('../../assets/imgs/pro.png') }
             style={{
                width: 50,
                height: 25,
                backgroundColor: 'transparent',
             }}
           />
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={[styles.avatarContainer, { gap: isTablet ? 20 : 10 }]}>
                <View style={{
                    flex: 0.4,
                    height: isTablet ? 200 : 100,
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                }}>
                    <Avatar.Image
                        size={isTablet ? 200 : 100}
                        source={{ uri: user?.photo }}
                        style={styles.avatarStyle}
                    />
                </View>
                <View style={{
                    flex: 1,
                    height: isTablet ? 200 : 100,
                    justifyContent: 'center',
                }}>
                    <ButtonConfig />
                    <View>
                        <ProItem />
                        <Text
                            style={{
                                fontSize: isTablet ? 55 : 25,
                                fontFamily: 'BarlowCondensed-SemiBoldItalic',
                                color: theme.text,
                            }}>
                            {user?.name}
                        </Text>
                    </View>
                    <Text
                        style={{
                            fontSize: isTablet ? 40 : 20,
                            fontFamily: 'BarlowCondensed-Italic',
                            color: theme.text,
                        }}
                    >
                        @{user?.username}
                    </Text>
                </View>
            </View>
            <View style={styles.disclaimerContainer}>
                <Text style={[styles.textDisclaimer, {
                    fontSize: isTablet ? 35 : 20,
                    marginBottom: isTablet ? 10 : 5,
                    color: theme.text
                }]}>
                    Let´s reach your goals every day!
                </Text>
                <Divider />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingBottom: 5,
        height: 'auto',
    },
    avatarContainer: {
        flexDirection: 'row',
        width: '100%',
    },
    avatarStyle: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        backgroundColor: 'transparent',
    },
    proItem: {
        position: 'absolute',
        left: 150,
        zIndex: 2,
        width: 50,
        height: 35,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
    },
    proText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    disclaimerContainer: {
        paddingHorizontal: 10,
        marginTop: 5,
        width: '100%',
        height: 'auto',
    },
    textDisclaimer: {
        fontFamily: 'BarlowCondensed-Regular',
        fontWeight: "500",
    },
    buttonConfig: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1,
    },
});

export default ProfileInfoItem;