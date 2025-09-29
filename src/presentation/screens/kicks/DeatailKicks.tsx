import React, { FunctionComponent, useEffect, useState } from "react";
import { SafeAreaView, FlatList, StyleSheet, Text, View, Dimensions, Linking } from "react-native";
import { useRoute } from "@react-navigation/native";
import FastImage from "react-native-fast-image";
import ButtonLinear from "../../components/global/ButtonLinear";
import { ShoeItemRuouteProps } from "../../../infrastructure/interfaces/components/kicks/KickDetailRoute";
import { ShoeItemProps } from "../../../infrastructure/interfaces/components/kicks/itemShoes";
import { ScrollView } from "react-native-gesture-handler";
import { getKick } from "../../../actions/application/application";
import HeaderStrike from "../../components/home/Header";
import { useTheme } from "../../hooks/useTheme";
import ReturnButtn from "../../components/global/ReturnButtom";
import useResponsive from "../../hooks/useResponsive";


const { width: screenWidth } = Dimensions.get("window");

const KicksDetail: FunctionComponent = () => {
    const route = useRoute();
    const { _id } = route.params as ShoeItemRuouteProps;
    const [currentIndex, setCurrentIndex] = useState(0);
    const { theme } = useTheme();


    const [kick, setKick] = useState<ShoeItemProps>();
    useEffect(() => {
        const fetchKick = async () => {
            const response = await getKick(_id);
            if (response.status === 200) {
                setKick(response.data);
            }
        };

        fetchKick();
    }, [_id])

    const handleScroll = (event: any) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
        setCurrentIndex(index);
    };

    const handleView = () => {
        console.log(kick?.link)
        if (kick?.link) {
            Linking.openURL(kick.link);
        }
    }

    const { pTop, pBottom } = useResponsive();

    return (
        <ScrollView
            contentContainerStyle={[style.container, {
                backgroundColor: theme.backgroundUniversal,
                paddingTop: pTop,
                paddingBottom: pBottom
            }]} >
            <HeaderStrike
                title="DETAIL"
                streak={0}
                progress="0/0"
                score={0}
            />
            <ReturnButtn />
            <View style={style.productHeader}>
                <View style={style.containerTitle}>
                    <Text style={[style.brandText, { color: theme.textSecondary }]}>{kick?.brand}</Text>
                    <Text style={[style.productNameText, { color: theme.textSecondary }]}>{kick?.title}</Text>
                </View>
                <View style={style.priceContainer}>
                    <Text style={[style.priceText, { color: theme.textSecondary }]}>${kick?.price}</Text>
                </View>
            </View>

            {/* Carrusel */}
            <View>
                <FlatList
                    contentContainerStyle={style.ContainerImage}
                    data={kick?.photos}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <FastImage
                            source={{
                                uri: item,
                                priority: FastImage.priority.high,
                                cache: FastImage.cacheControl.web,
                            }}
                            style={style.productImage}
                            resizeMode="contain"
                        />
                    )}
                />

                {/* Dots */}
                <View style={style.dotContainer}>
                    {kick?.photos.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                style.dot,
                                currentIndex === index && style.activeDot, // Cambia el estilo del dot activo
                            ]}
                        />
                    ))}
                </View>
            </View>
            <View style={style.detailsContainer}>
                <Text style={[style.availabilityText, { color: theme.textSecondary }]}>{kick?.subtitle}</Text>
                <Text style={[style.descriptionText, { color: theme.textSecondary }]}>{kick?.description}</Text>
            </View>
            <ButtonLinear
                colors={["#F36E46", "#FF563D"]}
                text="VIEW"
                textSize={20}
                onPress={handleView}
                width={300}
                height={40}
                borderRadius={7}
            />
        </ScrollView>
    );
};

export default KicksDetail;

const style = StyleSheet.create({
    container: {
        flexGrow: 1,
    },
    productHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    containerTitle: {
        width: 250,
    },
    brandText: {
        fontSize: 15,
        fontWeight: "bold",
        fontFamily: "BarlowCondensed-Bold",
    },
    productNameText: {
        fontSize: 30,
        fontFamily: "BarlowCondensed-Bold",
    },
    priceContainer: {
        alignItems: "flex-end",
        justifyContent: "space-between",
    },
    priceText: {
        fontSize: 40,
        fontFamily: "BarlowCondensed-Medium",
        fontStyle: "italic",
    },
    productImage: {
        width: screenWidth,
        height: 300,
    },
    ContainerImage: {
        height: 250,
    },
    dotContainer: {
        flexDirection: "row",
        justifyContent: "center",
        paddingVertical: 15,
        alignItems: "center",
    },
    dot: {
        width: '15%',
        height: 2,
        backgroundColor: "#C4C4C4",
        marginHorizontal: 5,
    },
    activeDot: {
        backgroundColor: "#F36E46",
    },
    detailsContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    availabilityText: {
        fontSize: 20,
        fontFamily: "BarlowCondensed-Bold",
        marginBottom: 15,
    },
    descriptionText: {
        fontSize: 20,
        fontFamily: "BarlowCondensed-Regular",
        marginBottom: 15,
        textAlign: "justify",
    },
});