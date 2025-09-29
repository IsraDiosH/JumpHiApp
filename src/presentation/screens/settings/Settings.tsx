import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ImageBackground,
} from 'react-native';
import ButtonLinear from '../../components/global/ButtonLinear';
import useResponsive from '../../hooks/useResponsive';
import { useTheme } from 'react-native-paper/src/core/theming';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ant from 'react-native-vector-icons/AntDesign';
import MaterialIcon from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks/useAuth';
import { UserInfo } from '../../../infrastructure/interfaces/https/user';
import { GetInforUser } from '../../../actions/profile/userinfo';
import { ChevronLeftIcon, Edit2Icon, Edit3Icon } from 'lucide-react-native';

const EditProfileScreen = () => {
    const { isTablet } = useResponsive();
    const theme = useTheme();
    const navigation = useNavigation();
    const { logout, sesionInfo } = useAuth()
    const [ user, setUser] = useState<UserInfo>();
    const [loading, setLoading] = useState<boolean>(true);


     useEffect(() => {
        (async () => {
          setLoading(true);
          const response = await GetInforUser(sesionInfo.idUser!);
          if (response.status === 200) {
            setUser(response.data);
            setLoading(false);
          }
        })();
      }, []);

    const Section = ({
        title,
        data,
        onPress,
    }: {
        title: string;
        data: any;
        onPress: () => void;
    }) => (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.section, {
                paddingVertical: isTablet ? 20 : 10,
                paddingHorizontal: isTablet ? 30 : 20,
                marginBottom: isTablet ? 30 : 20,
                width: isTablet ? '80%' : '100%',
            }]}
        >
            <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, {
                    fontSize: isTablet ? 40 : 25,
                }]}>
                    {title}
                </Text>
               <Edit3Icon

               />
            </View>
            {Object.entries(data).map(([key, value]) => (
                <Text key={key} style={[styles.sectionText, {
                    fontSize: isTablet ? 30 : 16,
                }]}>
                    <Text style={styles.bold}>{key}: </Text>
                    {value?.toString() || 'N/A'}
                </Text>
            ))}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.overlay}>
            <ImageBackground
                source={require('../../assets/signup/bgcancha.png')}
                imageStyle={{ resizeMode: 'cover', opacity: 1 }}
                style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: -1,
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                }} // Imagen siempre en el fondo
            />
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    margin: isTablet ? 10 : 0,
                }}>
                <TouchableOpacity
                    style={{ paddingVertical: 16, paddingHorizontal: 4 }}
                    onPress={() => navigation.goBack()}
                >
                    <ChevronLeftIcon size={25} name="left" color={'#fff'} />
                </TouchableOpacity>
                <Text
                    style={{
                        fontFamily: 'BarlowCondensed-Regular',
                        fontSize: isTablet ? 60 : 36,
                        lineHeight: isTablet ? 60 : 37, // Ajuste del lineHeight para centrar verticalmente
                        marginLeft: 1,
                        color: '#ffff',
                        fontWeight: '500',
                    }}>
                    Settings
                </Text>
            </View>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.legend}>
                    Press the card to change the information
                </Text>
                <Section
                    title="Personal Information"
                    data={{
                        Name: user?.name,
                        Email: user?.email,
                        Location: user?.location,
                        Birthdate: user?.birthday,
                        Username: user?.email,
                        
                    }}
                    onPress={() => navigation.navigate('EditProfile' as never)}
                />

                <Section
                    title="Sport Details"
                    data={{
                        Club: user?.favoriteTeams || 'Club Name',
                        'High School': user?.equipment || 'High School Name',
                        Weight: user?.bodySize?.ms === 'imperial' 
                            ? `${user?.bodySize?.lb || 'N/A'} lb` 
                            : `${user?.bodySize?.kg || 'N/A'} kg`,
                        Height: user?.bodySize?.ms === 'imperial' 
                            ? `${user?.bodySize?.ft || 'N/A'} ft ${user?.bodySize?.in || 'N/A'} in` 
                            : `${user?.bodySize?.cm || 'N/A'} cm`,
                        'Strong Hand': user?.hardHand || 'Derecha',
                        Position: user?.position || 'Point Guard',
                    }}
                    onPress={() => navigation.navigate('EditStats' as never)}
                />

                <Section
                    title="Account Settings"
                    data={{
                        Notifications: 'Enabled',
                        'Camera thumbnail in Video': 'Enabled',
                        'Training Goals': 'Amateur',
                        'Premium Account': 'No',
                    }}
                    onPress={() => navigation.navigate('EditSettings' as never)}
                />

                <View style={styles.containerButton}>
                    <ButtonLinear
                        colors={['#F36E46', '#FF563D']}
                        borderRadius={7}
                        text="Log Out"
                        width={isTablet ? '50%' : '80%'}
                        aling="center"
                        height={isTablet ? 80 : 55}
                        textSize={isTablet ? 40 : 25}
                        onPress={logout}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
    },
    section: {
        alignSelf: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        fontFamily: 'BarlowCondensed-Regular',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'BarlowCondensed-Bold',
    },
    sectionText: {
        fontSize: 16,
        marginBottom: 4,
        fontFamily: 'BarlowCondensed-Regular',
    },
    bold: {
        fontWeight: 'bold',
    },
    containerButton: {
        justifyContent: 'flex-end',
        alignItems: 'center',
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.9)', // Efecto de color con poca opacidad
    },
    legend: {
        fontSize: 16,
        fontFamily: 'BarlowCondensed-Regular',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 20,
    },
});

export default EditProfileScreen;