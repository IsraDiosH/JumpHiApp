import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import ButtonLinear from '../../components/global/ButtonLinear';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import InputGlobal from '../../components/global/InputGlobal';
import { UserInfo } from '../../../infrastructure/interfaces/https/user';
import { GetInforUser, UpdateInfoUser } from '../../../actions/profile/userinfo';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import EditPhoto from '../../components/profile/EditPhoto';
import FastImage from 'react-native-fast-image';

export interface EditProfileProps {
  name: string;
  photo?: string | null;
  username: string;
  location: string;
  birthdate: Date;
}

const EditProfile = () => {
  const [open, setOpen] = useState(false);
  const [birthdayCheck, setBirthdayCheck] = useState(true);
  const navigation = useNavigation();
  const [user, setUser] = useState<UserInfo | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);
  const {theme} = useTheme();
  const { sesionInfo } = useAuth();

  const [editUser, setEditUser] = useState<EditProfileProps>({
    name: '',
    photo: '',
    username: '',
    location: '',
    birthdate: new Date(),
  });

  // Función para cargar los datos del usuario
  const loadUserData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await GetInforUser(sesionInfo.idUser!);
      if (response.status === 200) {
        setUser(response.data);
        setEditUser({
          name: response?.data?.name || '',
          photo: response?.data?.photo || '',
          username: response?.data?.username || '',
          location: response?.data?.location || '',
          birthdate: new Date(response?.data?.birthday || new Date()),
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  }, [sesionInfo.idUser]);

  // Efecto para cargar datos cuando la pantalla recibe foco
  useFocusEffect(
    useCallback(() => {
      loadUserData();
      
      // Opcional: Limpiar caché de imágenes al entrar
      FastImage.clearMemoryCache();
      FastImage.clearDiskCache();
      
      return () => {
        // Limpieza si es necesaria al salir de la pantalla
      };
    }, [loadUserData])
  );

  const handleUpdateUser = async () => {
    try {
      const response = await UpdateInfoUser(
        {
          name: editUser.name,
          username: editUser.username,
          location: editUser.location,
          birthdate: editUser.birthdate,
        },
        sesionInfo.idUser!,
        editUser.photo !== user?.photo ? editUser.photo : undefined
      );
      
      if (response.status === 200) {
        // Recargar datos después de actualizar
        await loadUserData();
        Alert.alert('Perfil actualizado correctamente');
        navigation.goBack();
      } else {
        Alert.alert('Error al actualizar', response.error || 'Error desconocido');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      Alert.alert('Error', 'No se pudo actualizar el perfil');
    }
  };

const shortYears = (years: number) => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date;
}

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.backgroundUniversal}]}>
      <ScrollView contentContainerStyle={[styles.scrollContainer,{backgroundColor:theme.backgroundUniversal}]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.returnButton}>Return</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={[styles.title,{color:theme.text}]}>Account</Text>

        {/* Profile Image */}
        <View style={styles.profileImageContainer}>
          {/* <Image
            source={{
              uri: editUser.photo || 'https://via.placeholder.com/120',
            }}
            style={styles.profileImage}
          /> */}
          <EditPhoto
            imageProfile={editUser.photo}
            setImageProfile={image => setEditUser(prev => ({ ...prev, photo: image }))}
          />
        </View>

        <Text style={[styles.usernameDisplay,{color:theme.text}]}>{editUser.username}</Text>

        <View style={styles.formContainer}>
          {/* Name Input */}
          <Text style={[styles.dateLabel,{color:theme.text}]}>Name</Text>
          <InputGlobal
            width={'80%'}
            height={55}
            value={editUser.name}
            onChangeText={text => setEditUser(prev => ({ ...prev, name: text }))}
            placeholder="Enter your name"
            autoCapitalize="words"
            props={{
              autoComplete: 'name',
              autoCorrect: false,
            }}
            style={styles.inputGlobal}
          />

          {/* Username Input */}
          <Text style={[styles.dateLabel,{color:theme.text}]}>UserName</Text>
          <InputGlobal
            width={'80%'}
            height={55}
            value={editUser.username}
            onChangeText={text =>
              setEditUser(prev => ({ ...prev, username: text }))
            }
            placeholder="Username"
            autoCapitalize="none"
            props={{
              autoComplete: 'username',
              autoCorrect: false,
            }}
            style={styles.inputGlobal}
          />

          {/* Location Input */}
          <Text style={[styles.dateLabel,{color:theme.text}]}>Locaations</Text>
          <InputGlobal
            width={'80%'}
            height={55}
            value={editUser.location}
            onChangeText={text =>
              setEditUser(prev => ({ ...prev, location: text }))
            }
            placeholder="Set your location"
            autoCapitalize="words"
            props={{
              autoComplete: 'postal-address-region',
            }}
            style={styles.inputGlobal}
          />

          {/* Birthdate Field */}
          <Text style={[styles.dateLabel,{color:theme.text}]}>Birthdate</Text>
          <View style={styles.dateContainer}>
            <Pressable
              style={[styles.datePressable,{backgroundColor:theme.backgroundSecondary}]}
              onPress={() => setOpen(true)}>
             <Text style={[styles.dateText,{color:theme.text}]}>
                {editUser.birthdate.toDateString()}
              </Text>
            </Pressable>
          </View>

          <DatePicker
            modal
            mode="date"
            maximumDate={shortYears(13)}
            minimumDate={new Date(1900, 0, 1)}
            open={open}
            date={editUser.birthdate}
            onConfirm={date => {
              setOpen(false);
              setEditUser(prev => ({ ...prev, birthdate: date }));
              setBirthdayCheck(
                date.getFullYear() <= new Date().getFullYear() - 13,
              );
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </View>

        {/* Update Button */}
        <View style={styles.buttonContainer}>
          <ButtonLinear
            text="Update"
            onPress={handleUpdateUser}
            colors={['#FF6347', '#FF6347']}
            width="80%"
            height={50}
            borderRadius={8}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 30,
  },
  header: {
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  returnButton: {
    color: '#FF6347',
    fontSize: 18,
    fontFamily: 'BarlowCondensed-Regular',
  },
  title: {
    fontSize: 36,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'BarlowCondensed-BoldItalic',
    fontStyle: 'italic',
  },
  profileImageContainer: {
    alignSelf: 'center',
    marginBottom: 15,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#FF6347',
  },
  usernameDisplay: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'BarlowCondensed-Regular',
    fontStyle: 'italic',
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
    gap: 20,
  },
  inputGlobal: {
    marginBottom: -5,
  },
  dateContainer: {
    width: '80%',
    marginBottom: -10,
  },
  dateLabel: {
    fontFamily: 'BarlowCondensed-Regular',
    fontSize: 18,
    marginBottom: -10,
    fontStyle: 'italic',
    alignSelf: 'flex-start',
    marginHorizontal: 40,
  },
  datePressable: {
    borderWidth: 1,
    borderColor: '#FF6347',
    borderRadius: 8,
    padding: 15,
  },
  dateText: {
    fontSize: 16,
    fontFamily: 'BarlowCondensed-Regular',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
});

export default EditProfile;
