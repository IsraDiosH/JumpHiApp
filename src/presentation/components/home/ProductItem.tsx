import React, { FunctionComponent } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import type { Product } from "../../../infrastructure/interfaces/https/user";
import useResponsive from "../../hooks/useResponsive";
import ButtonLinear from "../global/ButtonLinear";
import { useTheme } from "../../hooks/useTheme";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Item } from "react-native-paper/lib/typescript/components/Drawer/Drawer";
import FastImage from "react-native-fast-image";

interface ProductItemProps {
    product: Product;
}

interface Route  {
    KicksDetail: {_id: string};
}

const ProductItem: FunctionComponent<ProductItemProps> = ({ product }) => {

    const { dWidth } = useResponsive();
    const { theme } = useTheme();

    const navigation = useNavigation<NavigationProp<Route>>(); 
        const handleViewDatialKick = () =>{
            navigation.navigate('KicksDetail', { _id: product._id});
        }

    return (
        <View
            style={[styles.contariner, {
                width: dWidth / 2,
                shadowColor: theme.text,
                backgroundColor: theme.backgroundSecondary,
            }]}
        >
            <FastImage
                source={{ uri: product.photo }}
                style={{ width: '100%', height: '60%' }}
                resizeMode="cover"
            />
            <ButtonLinear
                text="VIEW"
                textSize={25}
                width={100}
                height={45}
                borderRadius={7}
                onPress={handleViewDatialKick}
                colors={['#F36E46', '#FF563D']}
                aling="center"
            />
            <Text style={[{ color: theme.text }, styles.brand]}>
                {product.brand}
            </Text>
            <Text numberOfLines={2} ellipsizeMode="head" style={[{ color: theme.text }, styles.title]}>
                {product.title}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    contariner: {
        minHeight: 300,
        maxHeight: 320,
        borderRadius: 10,
        padding: 10,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    brand: {
        fontSize: 17,
        fontFamily: 'BarlowCondensed-Bold',
        textAlign: 'left'
    },
    title: {
        fontSize: 23,
        fontFamily: 'BarlowCondensed-Regular',
        textAlign: 'left'
    }
});

export default ProductItem;