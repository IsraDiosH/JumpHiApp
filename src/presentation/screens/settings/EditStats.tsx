import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Modal,
    Alert,
} from 'react-native';
import { UserInfo } from '../../../infrastructure/interfaces/https/user';
import { useAuth } from '../../hooks/useAuth';
import {
    GetInforUser,
    UpdateEstatsUser,
    UpdateInfoUser,
} from '../../../actions/profile/userinfo';
import { useNavigation } from '@react-navigation/native';
import StrongHandSelector from '../../components/profile/StrongHandsSelector';
import PositionSelector from '../../components/auth/PositionSelector';
import PositionSelectorEdit from '../../components/profile/PostitonSelector';
import TeamSelector from '../../components/profile/TeamSelector';
import MetricsEditor from '../../components/profile/HeightEditor';
import WeightEditorModal from '../../components/profile/WeightEditor';
import HeightEditorModal from '../../components/profile/HeightEditor';
import { useTheme } from '../../hooks/useTheme';
import ReturnButtn from '../../components/global/ReturnButtom';

export interface EditStatsProps {
    hardHand: string;
    position: string;
    favoriteTeams: Array<string> | string;
    bodySize: {
        ms: string;
        ft: number;
        in: number;
        cm: number;
        lb: number;
        kg: number;
    };
}
const EditStats = () => {
    const [strongHand, setStrongHand] = useState('');
    const [position, setPosition] = useState('');
    const [team, setTeam] = useState('');
    const [showHandSelector, setShowHandSelector] = useState(false);
    const [showPositionSelector, setShowPositionSelector] = useState(false);
    const [showTeamSelector, setShowTeamSelector] = useState(false);
    const [showWeightEditor, setShowWeightEditor] = useState(false);
    const [showHeightEditor, setShowHeightEditor] = useState(false);
    const [user, setUser] = useState<UserInfo | undefined>(undefined);
    const [loading, setLoading] = useState<boolean>(true);
    const navigation = useNavigation();
    const { theme } = useTheme();
    const { sesionInfo } = useAuth();
    const [editUser, setEditUser] = useState<EditStatsProps>({
        hardHand: '',
        position: '',
        favoriteTeams: [],
        bodySize: {
            ms: '',
            ft: 0,
            in: 0,
            cm: 0,
            lb: 0,
            kg: 0,
        },
    });

    useEffect(() => {
        (async () => {
            setLoading(true);
            const response = await GetInforUser(sesionInfo.idUser!);
            if (response.status === 200) {
                setUser(response.data);
                console.log('User:', user!);
                setLoading(false);
            }
        })();
    }, []);

    // useEffect(() => {
    //     if (user) {
    //         setEditUser({
    //             hardHand: user.hardHand || '',
    //             position: user.position || '',
    //             favoriteTeams: user.favoriteTeams || [],
    //             bosySize: {
    //                 ms: user.bodySize?.ms || '',
    //                 ft: user.bodySize?.ft || 0,
    //                 in: user.bodySize?.in || 0,
    //                 cm: user.bodySize?.cm || 0,
    //                 lb: user.bodySize?.lb || 0,
    //                 kg: user.bodySize?.kg || 0,
    //             },
    //         });

    useEffect(() => {
        (async () => {
            setLoading(true);
            const response = await GetInforUser(sesionInfo.idUser!);
            if (response.status === 200) {
                setUser(response.data);
                console.log('User:', user!);
                setLoading(false);
            }
        })();
    }, []);

    useEffect(() => {
        if (user) {
            setEditUser({
                hardHand: user.hardHand || '',
                position: user.position || '',
                favoriteTeams: user.favoriteTeams || [],
                bodySize: {
                    ms: user.bodySize?.ms || '',
                    ft: user.bodySize?.ft || 0,
                    in: user.bodySize?.in || 0,
                    cm: user.bodySize?.cm || 0,
                    lb: user.bodySize?.lb || 0,
                    kg: user.bodySize?.kg || 0,
                },
            });
        }
    }, [user]);

    const handleUpdateHand = async (newHand: string) => {
        console.log('Updating hand to:', newHand);

        // Crear un objeto actualizado
        const updatedEditUser = {
            ...editUser,
            hardHand: newHand,
        };

        // Actualizar el estado
        setEditUser(updatedEditUser);

        try {
            console.log('Updating user:', updatedEditUser); // Usar el objeto actualizado directamente
            const response = await UpdateEstatsUser(updatedEditUser, sesionInfo.idUser!);
            if (response.status === 200) {
                Alert.alert('User updated successfully');
                navigation.goBack();
            }
        } catch (e) {
            console.log(e);
        }
    };


    const handleUpdatePosition = async (newPosition: string) => {
        console.log('Updating position to:', newPosition);

        const updatedEditUser = {
            ...editUser,
            position: newPosition,
        };

        setEditUser(updatedEditUser);

        try {
            console.log('Updating user:', updatedEditUser);
            const response = await UpdateEstatsUser(updatedEditUser, sesionInfo.idUser!);
            if (response.status === 200) {
                Alert.alert('Position updated successfully');
                navigation.goBack();
            }
        } catch (e) {
            console.log(e);
        }
    };

    const handleUpdateTeams = async (newTeams: string[]) => {
        console.log('Updating teams to:', newTeams);

        const updatedEditUser = {
            ...editUser,
            favoriteTeams: newTeams,
        };

        try {
            console.log('Updating user:', updatedEditUser);
            const response = await UpdateEstatsUser(updatedEditUser, sesionInfo.idUser!);
            console.log('Response:', response);
            if (response.status === 200) {
                Alert.alert('Teams updated successfully');
                navigation.goBack();
            }
        } catch (e) {
            console.log(e);
        }
    };

    const handleUpdateMetrics = async (newMetrics: EditStatsProps['bodySize']) => {
        console.log('Updating metrics to:', newMetrics);

        const updatedEditUser = {
            ...editUser,
            bodySize: newMetrics,
        };

        try {
            console.log('Updating user:', updatedEditUser);
            const response = await UpdateEstatsUser(updatedEditUser, sesionInfo.idUser!);
            console.log('Response:', response);
            if (response.status === 200) {
                Alert.alert('Metrics updated successfully');
                navigation.goBack();
            }
        } catch (e) {
            console.log(e);
        }
    }


    const renderField = (label: string, value: string, onPress: () => void) => (
        <View style={styles.fieldContainer}>
            <Text style={[styles.fieldLabel,{color:theme.text}]}>{label}</Text>
            <TouchableOpacity style={styles.fieldButton} onPress={onPress}>
                <Text style={styles.fieldValue}>{value}</Text>
            </TouchableOpacity>
        </View>
    );

    const getHeightText = () => {
        if (!user?.bodySize) return '0 ft 0 in';
        return user.bodySize.ms === 'imperial'
            ? `${user.bodySize.ft} ft ${user.bodySize.in} in`
            : `${user.bodySize.cm} cm`;
    };

    const getWeightText = () => {
        if (!user?.bodySize) return '0 lb';
        return user.bodySize.ms === 'imperial'
            ? `${user.bodySize.lb} lb`
            : `${user.bodySize.kg} kg`;
    };

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.backgroundUniversal }]}>
              <ReturnButtn/>

            {/* Title */}
            <Text style={[styles.title,{color:theme.text}]}>Sport Details</Text>

            {/* Form Fields */}
            <View style={styles.formContainer}>
                {renderField('Strong Hand', user?.hardHand || '', () =>
                    setShowHandSelector(true),
                )}
                {renderField('Weight', getWeightText(), () =>
                    setShowWeightEditor(true),
                )}
                {renderField('Height', getHeightText(), () =>
                    setShowHeightEditor(true),
                )}
                {renderField('Position', user?.position || '', () =>
                    setShowPositionSelector(true),
                )}
                {renderField('Teams', user?.favoriteTeams?.join(', ') || '', () =>
                    setShowTeamSelector(true),
                )}
            </View>

            {/* Modals */}
            <PositionSelectorEdit
                visible={showPositionSelector}
                currentPosition={user?.position || ''}
                onClose={() => setShowPositionSelector(false)}
                onSave={handleUpdatePosition}
            />

            <StrongHandSelector
                visible={showHandSelector}
                currentHand={user?.hardHand || ''}
                onClose={() => setShowHandSelector(false)}
                onSave={handleUpdateHand}
                user={user}
            />

            <TeamSelector
                visible={showTeamSelector}
                currentTeams={user?.favoriteTeams || []}
                onClose={() => setShowTeamSelector(false)}
                onSave={handleUpdateTeams}
            />

            <WeightEditorModal
                visible={showWeightEditor}
                user={user}
                onClose={() => setShowWeightEditor(false)}
                onUpdate={handleUpdateMetrics}
            />

            <HeightEditorModal
                visible={showHeightEditor}
                user={user}
                onClose={() => setShowHeightEditor(false)}
                onUpdate={handleUpdateMetrics}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    returnButton: {
        color: '#FF6347',
        fontSize: 18,
    },
    title: {
        fontSize: 36,
        fontWeight: '500',
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 40,
        fontFamily: 'BarlowCondensed-BoldItalic',
    },
    formContainer: {
        gap: 20,
    },
    fieldContainer: {
        marginBottom: 10,
        width: '90%',
        alignContent: 'center',
        alignSelf: 'center',
        height: 80,
    },
    fieldLabel: {
        fontSize: 18,
        textAlign: 'right',
        marginBottom: 8,
        fontFamily: 'BarlowCondensed-Regular',
    },
    fieldButton: {
        backgroundColor: '#e0e0e0',
        borderRadius: 8,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    fieldValue: {
        color: '#333',
        fontSize: 20,
        fontFamily: 'BarlowCondensed-Regular',
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    modalTitle: {
        fontSize: 20,
        marginLeft: 16,
        fontFamily: 'BarlowCondensed-Bold',
    },
});

export default EditStats;
