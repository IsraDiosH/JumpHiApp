import React, { FunctionComponent } from "react";
import { FlatList, Text, View } from "react-native";
import type { PlanItem as PlanItemType } from "../../../../infrastructure/interfaces/https/leaderboard";
import PlanItem from "../plans/PlanItem";

interface ItemListSectionProps {
    data: Array<PlanItemType>;
}

const ItemListSection: FunctionComponent<ItemListSectionProps> = ({ data }) => {
    return (
        <FlatList
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => <PlanItem plan={item} index={index} />}
            contentContainerStyle={{
                gap: 10,
                paddingHorizontal: 10,
                paddingVertical: 10,
            }}
        />
    );
};

export default ItemListSection;
