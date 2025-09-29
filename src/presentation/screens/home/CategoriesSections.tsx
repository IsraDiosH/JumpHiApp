import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { FunctionComponent } from "react";
import { FlatList, SectionList, StyleSheet, Text, View } from "react-native";
import LoadingScreen from "../../components/global/LoadingScreen";
import { getSectionedCategories } from "../../../actions/application/application";
import { useTheme } from "../../hooks/useTheme";
import HeaderListSectionCategory from "../../components/home/categories/HeaderListSectionCategory";
import ItemListSection from "../../components/home/categories/ItemListSection";

const CategoriesSections: FunctionComponent = () => {

    const theme = useTheme();
    const queryClient = useQueryClient();
    const { data, error, isLoading, isLoadingError } = useQuery({
        queryKey: ["categories-sectioned"],
        queryFn: async () => {

            const { data } = await getSectionedCategories();

            const trated = data?.map((item) => {
                return {
                    title: item.title,
                    cover: item.cover,
                    id: item._id,
                    data: [
                        item.plans.map((plan) => plan)
                    ]
                }
            });

            return trated;
        },
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        gcTime: 1000 * 60 * 30,
        initialData: () => queryClient.getQueryData(["categories-sectioned"]),
    });

    if (isLoading) return <LoadingScreen />;
    if (isLoadingError || error) return <Text>Error to load</Text>;

    return (
        <View style={[styles.container, { backgroundColor: theme.theme.backgroundUniversal }]}>
            <SectionList
                sections={data!} 
                renderSectionHeader={({section: { title, cover }}) => <HeaderListSectionCategory title={title} image={cover} />}
                renderItem={({ section: { data }, separators }) => <ItemListSection data={data[0]} />}
                stickyHeaderHiddenOnScroll={false}
                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={true}
                showsHorizontalScrollIndicator={false}

            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    }
});

export default CategoriesSections;
