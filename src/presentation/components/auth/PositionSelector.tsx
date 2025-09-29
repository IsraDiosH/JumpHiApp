import React, { FunctionComponent, memo, useEffect, useMemo, useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useResponsive from "../../hooks/useResponsive";
import Animated, { Easing, FadeIn, PinwheelIn, SlideInDown, SlideInLeft } from "react-native-reanimated";
import useAuthStore from "../../store/useAuth";
import { PositionItem, PositionSelectorProps } from "../../../infrastructure/interfaces/components/register/registerInterfaces";



const PositionSelector: FunctionComponent = () => {

    const positionPreferred = useAuthStore(state => state.register?.positionPreferred);
    const setPosisionPreferred = useAuthStore(state => state.setRegisterState);
    const AnimatedImage = Animated.createAnimatedComponent(Image);
    const mountedRef = useRef(false); //referencia para saber si el componente ya se monto
    const TouchableAnimated = Animated.createAnimatedComponent(TouchableOpacity);
    const { isTablet } = useResponsive();


    const PositionsItems: PositionItem[] = useMemo(() => [
        {
            id: 1,
            name: 'Small Forward',
            label: 'SF - Small Forward',
            image: require('../../assets/signup/sfposition.png'),
        },
        {
            id: 2,
            name: 'Center',
            label: 'C - Center',
            image: require('../../assets/signup/centerposition.png'),
        },
        {
            id: 3,
            name: 'Shooting Guard',
            label: 'SG - Shooting Guard',
            image: require('../../assets/signup/sgposition.png'),
        },
        {
            id: 4,
            name: 'Power Forward',
            label: 'PF - Power Forward',
            image: require('../../assets/signup/pfposition.png'),
        },
        {
            id: 5,
            name: 'Point Guard',
            label: 'PG - Point Guard',
            image: require('../../assets/signup/pgposition.png'),
        },
    ], []);

    useEffect(() => {
        //cuando el componente se monta se cambia el valor de mounted a true
        //con redux se puede hacer de otra forma sin necesidad de hacer este tucaso
        setTimeout(() => {
            mountedRef.current = true;
        }, 100);
    }, [])

    const handleSelectPosition = (position: PositionItem) => {
        setPosisionPreferred({ 
            positionPreferred: positionPreferred === position.name ? undefined : position.name
        });
    }

    const ItemShirt = memo(({ item }: PositionSelectorProps) => {
        return (
            <TouchableAnimated
                entering={mountedRef.current ? undefined : SlideInLeft.delay(100 * item.id)}
                style={{ margin: isTablet ? 10 : 5 }}
                onPress={() => handleSelectPosition(item)}
            >
                <AnimatedImage

                    entering={
                        mountedRef.current ? undefined :
                            PinwheelIn.delay(110 * item.id).duration(300).easing(Easing.inOut(Easing.quad))
                    }
                    source={item.image}
                    style={{
                        width: isTablet ? 200 : 100,
                        height: isTablet ? 200 : 100,
                        borderColor: '#F36E46',
                        borderWidth: positionPreferred === item.name ? (isTablet ? 10 : 5) : 0,
                        borderRadius: 1000,
                    }}
                />
            </TouchableAnimated>
        );
    }, (prevProps, nextProps) => prevProps.item.name === nextProps.item.name);

    const ItemList = memo(({ item }: PositionSelectorProps) => {
        return (
            <Text
                style={{
                    color: positionPreferred === item.name ? '#F36E46' : '#fff',
                    fontSize: isTablet ? 50 : 30,
                    textAlign: 'center',
                    margin: isTablet ? 10 : 5,
                    fontFamily: 'BarlowCondensed-Regular',
                }}
            >
                {item.label}
            </Text>
        )
    }, (prevProps, nextProps) => prevProps.item.label === nextProps.item.label);

    return (
        <View style={styles.container}>
            <View style={styles.selectionContainer}>
                <View
                    style={{
                        flex: 1,
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        borderColor: 'tomato',
                        paddingHorizontal: isTablet ? 110 : 10,
                    }}
                >
                    {
                        PositionsItems.map((item, index) => (
                            <ItemShirt key={index} item={item} />
                        ))
                    }
                </View>
            </View>
            <View style={styles.selectionContainer}>
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Animated.View
                        entering={
                            mountedRef.current ? undefined :
                                SlideInDown.delay(300)
                        }
                        style={{
                            padding: isTablet ? 20 : 10,
                            paddingHorizontal: isTablet ? 50 : 20,
                            width: 'auto',
                            height: '100%',
                            borderRadius: 10,
                            backgroundColor: '#24242490',
                            justifyContent: 'center',
                        }}
                    >
                        {
                            PositionsItems.map((item, index) => (
                                <ItemList key={index} item={item} />
                            ))
                        }
                    </Animated.View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 9,
        flexDirection: 'column',
        borderColor: 'blue',
        marginBottom: 5,
    },
    selectionContainer: {
        flex: 1,
    },
});

export default PositionSelector;
