import React, { FunctionComponent } from "react";
import { FlatList, View } from "react-native";
import type { Product } from "../../../infrastructure/interfaces/https/user";
import ProductItem from "./ProductItem";

interface CarrouselProductsProps {
    data: Array<Product>;
    moreComponent?: React.ReactNode;
}

const CarrouselProducts: FunctionComponent<CarrouselProductsProps> = ({ data, moreComponent }) => {
    return (
        <FlatList
                data={data}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item._id}
                //intervalo de desplaxamiento, 200 es el ancho de cada item
                snapToInterval={200}
                //alineacion de los items
                snapToAlignment="start"
                //velocidad de desplazamiento
                decelerationRate="fast"
                ListFooterComponent={() => <>{moreComponent}</>}
                renderItem={({ item }) => <ProductItem product={item} />}
                contentContainerStyle={{
                    gap: 10,
                    paddingHorizontal: 10,
                    paddingVertical: 10,
                }}
                ListFooterComponentStyle={{
                    padding: 10,
                }}
            />
    );
};

export default CarrouselProducts;
