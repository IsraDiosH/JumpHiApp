import { FunctionComponent } from "react";
import { ShoeItemProps } from "../../../infrastructure/interfaces/components/kicks/itemShoes";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FastImage from "react-native-fast-image";
import ButtonLinear from "../global/ButtonLinear";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { useTheme } from "../../hooks/useTheme";


export interface Route  {
    KicksDetail: {_id: string};
}

const ItemShoes : FunctionComponent<ShoeItemProps> = ( item ) => {
    const navigation = useNavigation<NavigationProp<Route>>(); 
    const {theme} = useTheme();
    const handleViewDatialKick = () =>{
        navigation.navigate('KicksDetail', { _id:item._id });
    }

    return (
        <View key={item._id} style={styles.shoeCard}>
            <TouchableOpacity 
            onPress={handleViewDatialKick}
            >
            <FastImage
                source={{ 
                    uri: item.photo,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.web
                }}
                style={[styles.shoeImage,{backgroundColor:theme.backgroundSecondary}]}
                resizeMode="contain"
                />
            <Text style={[styles.brandText,{color:theme.textSecondary}]}>
                {item.brand}
            </Text>
            <Text style={[styles.titleText,{color:theme.textSecondary}]}>
                {item.title}
            </Text>
        </TouchableOpacity>
        </View>
    )
}

export default ItemShoes;


const styles = StyleSheet.create({
    shoeCard: {
        width: '48%',
        borderRadius: 8,
        marginVertical: 8,
        padding : 10,
    },
    shoeImage: {
        width: '100%',
        height: 200,
        marginBottom: 10,
    },
    viewButton : {
        backgroundColor : '#F8971D',
        borderRadius : 5,
        alignItems : 'center',
        marginBottom : 10,
    },
    viewButtonText : {
        fontWeight : 'bold',
        fontFamily : 'BarloCOndensed-Bold',
        fontSize : 16,
    },
    brandText : {
        fontSize : 15,
        color : '#999999',
        marginBottom : 2,
        fontFamily : 'BarlowCondensed-Regular',
    },
    titleText : {
        fontSize : 20,
        color : '#333333',
        fontFamily : 'BarlowCondensed-Medium',
    }
})