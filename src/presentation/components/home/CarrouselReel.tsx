import React, { FunctionComponent } from "react";
import { FlatList, Text, View } from "react-native";
import type { VideoHome } from "../../../infrastructure/interfaces/https/user";
import ReelItem from "./ReelItem";

export interface CarrouselReelProps {
    data: Array<VideoHome>;
    moreComponent?: React.ReactNode;
}

const CarrouselReel: FunctionComponent<CarrouselReelProps> = ({ data, moreComponent }) => {
    return (
        <FlatList
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false}
            ListFooterComponent={() => <>{moreComponent}</>}
            renderItem={({ item, index }) => <ReelItem item={item} index={index} />}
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

export default CarrouselReel;
