import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React, { FunctionComponent } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { NavigationParamBase } from "../../../infrastructure/interfaces/components/navigation/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategoryById } from "../../../actions/application/application";
import LoadingScreen from "../../components/global/LoadingScreen";
import { useTheme } from "../../hooks/useTheme";
import HeaderListSectionCategory from "../../components/home/categories/HeaderListSectionCategory";
import CarrouselReel from "../../components/home/CarrouselReel";
import useResponsive from "../../hooks/useResponsive";
import PlanItem from "../../components/home/plans/PlanItem";

const CategoryDetail: FunctionComponent = () => {

    const { params: { id } } = useRoute<RouteProp<NavigationParamBase, 'CategoryDetail'>>();

    const navigation = useNavigation();
    const { theme } = useTheme();
    const { isTablet } = useResponsive();

    const queryClient = useQueryClient();

    const { data, error, isLoading, isLoadingError, refetch } = useQuery({
        queryKey: ["category-detail", id],
        queryFn: async () => {
            const { data, error } = await getCategoryById(id);

            if (error) {
                throw new Error('Error to load category');
            }

            return data;
        },
        staleTime: 1000 * 60 * 50, // 50 minutos
        gcTime: 1000 * 60 * 60, // 1 hora
        refetchOnWindowFocus: false, // Evita refetch al cambiar de pantalla
        refetchOnMount: false, // Evita refetch al montar el componente
        initialData: () => queryClient.getQueryData(["category-detail", id]),
    });

    if (isLoading) return <LoadingScreen />;

    if (isLoadingError || error) {
        console.log(error);
        navigation.goBack();
    }

    return (
        <FlatList
            data={data?.plans!}
            nestedScrollEnabled={true}
            ListHeaderComponent={() => (
                <>
                    <HeaderListSectionCategory
                        title={data?.category.title!}
                        image={data?.category.cover!}
                    />
                    <View style={styles.containerPopularVideos}>
                        <Text style={[{ color: theme.textSecondary }, styles.textPopular]}>
                            Most popular videos
                        </Text>
                        <CarrouselReel
                            data={data?.mostPopularVideos!}
                        />
                    </View>
                </>
            )}
            renderItem={({ item, index }) => <PlanItem plan={item} index={index} width={'100%'} height={150} marginHorizontal={0} />}
            contentContainerStyle={[styles.container, { backgroundColor: theme.backgroundUniversal }]}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        borderWidth: 2,
        gap: 10,
        paddingHorizontal: 10,
        paddingBottom: 100,
    },
    containerPopularVideos: {
        flexGrow: 1,
    },
    textPopular: {
        fontSize: 30,
        fontFamily: 'BarlowCondensed-Bold',
        paddingHorizontal: 10,
        fontStyle: 'italic'
    }
});

export default CategoryDetail;
