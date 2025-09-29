import React, { FunctionComponent } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { CarrouselReelProps } from "./CarrouselReel";
import { CategoryHome } from "../../../infrastructure/interfaces/https/user";
import CategoryItem from "./CategoryItem";
import ButtonLinear from "../global/ButtonLinear";
import { useNavigation } from "@react-navigation/native";

interface CategoriesCarrouselProps {
    data: Array<CategoryHome>;
    moreComponent?: React.ReactNode;
}

const CategoriesCarrousel: FunctionComponent<CategoriesCarrouselProps> = ({ data, moreComponent }) => {

    const navigation = useNavigation();

    return (
        <View style={{ width: '100%', height: 200 }}>
            <FlatList
                data={data}
                horizontal
                showsHorizontalScrollIndicator={false}
                //intervalo de desplaxamiento, 260 es el ancho de cada item
                snapToInterval={260}
                //alineacion de los items
                snapToAlignment="start"
                //velocidad de desplazamiento
                decelerationRate="fast"
                //ListFooterComponent={() => <>{moreComponent}</>}
                renderItem={({ item, index }) => <CategoryItem item={item} index={index} />}
                contentContainerStyle={{
                    gap: 10,
                    paddingHorizontal: 10,
                    paddingVertical: 10,
                }}
                ListFooterComponentStyle={{
                    padding: 10,
                }}
            />
            <View style={styles.floatingButtonContainer}>
                <ButtonLinear
                    colors={['#5DCE59', '#00CEFE']}
                    text="VIEW MORE"
                    textSize={25}
                    width={130}
                    height={50}
                    fontWeight={'bold'}
                    borderRadius={7}
                    onPress={() => navigation.navigate('CategoriesSections' as never)}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    floatingButtonContainer: { 
        alignItems: 'center', 
        marginVertical: 10,
        position: 'absolute', 
        justifyContent: 'center', 
        bottom: 0, 
        width: '100%'
    }
});

export default CategoriesCarrousel;
