import React, { FunctionComponent, memo, useEffect, useRef } from "react";
import { Alert, Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TitleCreator from "../../../components/global/TitleCreator";
import Animated, { FadeInLeft } from "react-native-reanimated";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import { useNavigation } from "@react-navigation/native";
import useAuthStore from "../../../store/useAuth";
import ButtonLinear from "../../../components/global/ButtonLinear";
import { ItemPropsInterface, ItemType } from "../../../../infrastructure/interfaces/components/register/registerInterfaces";


const UltimateGoal: FunctionComponent = () => {

    const AnimationRef = useRef(false);
    const AnimatedButton = Animated.createAnimatedComponent(TouchableOpacity);
    const { isTablet } = useResponsive();
    const theme = useTheme();
    const navigation = useNavigation();

    //const dispatch = useDispatch();
    //const { finalGoal } = useSelector((state: AppState) => state.registerUser);
    const finalGoal = useAuthStore(state => state.register?.finalGoal);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    useEffect(() => {
        const mountedControl = setTimeout(() => {
            AnimationRef.current = true;
        }, 100)

        return () => clearTimeout(mountedControl);
    }, []);

    const Items: ItemType[] = [
        {
            label: 'To become Pro',
            photo: require('../../../assets/signup/Star1.png')
        },
        {
            label: 'Play College',
            photo: require('../../../assets/signup/playcollege.png')
        },
        {
            label: 'Play Varsity',
            photo: require('../../../assets/signup/playshirt.png')
        },
        {
            label: 'To get Scouted',
            photo: require('../../../assets/signup/playscout.png')
        }
    ]

    const handleNavigate = () => {
        if (!finalGoal?.length) {
            Alert.alert('Please select your final goal');
            return;
        }
        navigation.navigate('LookingSkills' as never);
    }

    const handleSelectGoal = (goal: string) => {

        if (finalGoal?.includes(goal)) {
            setRegisterData({ finalGoal: finalGoal.filter((item: string) => item !== goal) });
        } else {
            setRegisterData({ finalGoal: [...finalGoal!, goal] });
        }
    }

    const ItemGoal: FunctionComponent<ItemPropsInterface> = memo(({ onPress, item }) => (
        <AnimatedButton
            entering={
                AnimationRef.current ? undefined :
                    FadeInLeft.delay(30 * item.label.length).duration(500)
            }
            onPress={onPress}
            style={[{
                flexDirection: 'row',
                borderColor: '#F06F49',
                height: isTablet ? 80 : 50,
                width: isTablet ? '70%' : '100%',
                borderRadius: 7,
                borderWidth: 1,
                backgroundColor: finalGoal?.includes(item.label) ?
                    '#F06F49' : theme.dark ? '#000' : '#FFF'
            }]}>
            <View style={{
                width: '20%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <Image
                    source={item.photo}
                    style={{
                        width: '60%',
                        height: '60%',
                        tintColor: finalGoal?.includes(item.label) ?
                            '#FFF' : theme.dark ? '#FAFAFA' : '#545454'
                    }}
                    resizeMode="contain"
                />
            </View>
            <View style={{
                width: '80%',
                height: '100%',
                justifyContent: 'center',
                paddingHorizontal: isTablet ? 20 : 10,
            }}>
                <Text style={{
                    color: finalGoal?.includes(item.label) ?
                        '#FFF' : theme.dark ? '#fff' : '#545454',
                    fontFamily: 'BarlowCondensed-Light',
                    fontSize: isTablet ? 30 : 20,
                }}>
                    {item.label}
                </Text>
            </View>
        </AnimatedButton>
    ), (prev, next) => prev.item.label === next.item.label);

    return (
        <View style={styles.container}>
            <TitleCreator title="What is your ultimate goal?" />
            <View style={[styles.content, {
                paddingHorizontal: isTablet ? 40 : 20,
                paddingVertical: 30,
                gap: isTablet ? 20 : 10,
            }]}>
                {
                    Items.map((item, index) =>
                        <ItemGoal
                            key={index}
                            onPress={() => handleSelectGoal(item.label)}
                            item={item}
                        />
                    )
                }
            </View>
            <View style={styles.nextStepContainer}>
                <ButtonLinear
                    colors={['#F36E46', '#FF563D']}
                    borderRadius={7}
                    text="CONTINUE"
                    width={isTablet ? '50%' : '80%'}
                    aling="center"
                    height={isTablet ? 80 : 55}
                    textSize={isTablet ? 40 : 25}
                    onPress={handleNavigate}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 8,
    },
    nextStepContainer: {
        flex: 2,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
})

export default UltimateGoal;
