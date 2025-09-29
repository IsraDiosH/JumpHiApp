import React, { FunctionComponent, memo, useMemo, useState } from "react";
import { Image, ScrollView, ScrollViewBase, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PagerView from "react-native-pager-view";
import Animated, { PinwheelIn, PinwheelOut, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import useResponsive from "../../hooks/useResponsive";
//import TeamList from "../profile/TeamList";
import useAuthStore from "../../store/useAuth";
import PagerTeamList from "./PagerTeamList";

export type Team = {
    name: string;
    photo: string;
    photoDark?: string;
}

const PagerNBATeams: FunctionComponent = () => {

    const [actualIndex, setActualIndex] = useState<number>(0);

    const positionMove = useSharedValue(0);
    const positionDots = useSharedValue(0);

    const teamsLiked = useAuthStore(state => state.register?.teamsLiked);
    const setRegisterData = useAuthStore(state => state.setRegisterState);

    const { isTablet } = useResponsive();

    const NBA_TEAMS: Team[] = useMemo(() => [
        {
            name: 'Blazers',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/BLAZERS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/c1a30a39-b68f-40d5-8abf-564ede9f2a12_4_11zon.webp',
        },
        {
            name: 'Bucks',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/BUCKS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/3a52b95c-d4ab-46ee-9a58-1e225700d2d9_28_11zon.webp',
        },
        {
            name: 'Bulls',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/BULLS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/1ebdc167-1a1e-4f2d-9f5a-efcaa2772238_22_11zon.webp',
        },
        {
            name: 'Cavs',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/CAVS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/47bb891c-ff3f-4786-85d2-7a1b63d6c670_27_11zon.webp',
        },
        {
            name: 'Celtics',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/CELTICS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/10c511b4-5faf-497d-955b-1c24aa943e7e_30_11zon.webp',
        },
        {
            name: 'Clippers',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/CLIPPERS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/97ef9d76-a1f5-4e41-88fe-10c665f847bc_10_11zon.webp',
        },
        {
            name: 'Grizzlies',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/GRIZZLIES.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/36fb6852-4a8e-44b7-a9bf-0793b9c1ef0a_9_11zon.webp',
        },
        {
            name: 'Hawks',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/HAWKS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/09f12a0b-f420-45d6-869c-08ca44e1651f_21_11zon.webp',
        },
        {
            name: 'Heat',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/HEAT.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/33382c59-a8e9-4485-9900-0a38dd38aae2_23_11zon.webp',
        },
        {
            name: 'Hornets',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/HORNETS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/bf787db5-dea9-48bd-8639-04afc1cc3866_18_11zon.webp',
        },
        {
            name: 'Jazz',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/JAZZ.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/ae97d25a-6692-41a5-a871-82bea157d967_1_11zon.webp',
        },
        {
            name: 'Kings',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/KINGS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/002a6ee6-ff5c-4ae9-9d21-2266e181478d_5_11zon.webp',
        },
        {
            name: 'Knicks',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/KNICKS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/f36d0e73-523e-4958-aaa0-d1dec08a495a_29_11zon.webp',
        },
        {
            name: 'Lakers',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/LAKERS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/6e2f33d6-12ca-4585-984d-b2937d2cac12_11_11zon.webp',
        },
        {
            name: 'Magic',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/MAGIC.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/e7c67c82-1d2b-4533-8700-7a0dc2c4da80_26_11zon.webp',
        },
        {
            name: 'Mavericks',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/MAVERICKS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/2dfc39eb-5f52-4970-8b16-dc48977f62f7_14_11zon.webp',
        },
        {
            name: 'Nets',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/NETS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/6a0d1412-b26d-45d8-883a-81981bbf237c_20_11zon.webp',
        },
        {
            name: 'Nuggets',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/NUGGETS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/216b63b3-9724-47e2-917f-f82799f7a4bb_15_11zon.webp',
        },
        {
            name: 'Pacers',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/PACERS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/33cd19bd-bb3d-49e8-b056-ec51b3a350a0_24_11zon.webp',
        },
        {
            name: 'Pelicans',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/PELICANS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/3c56d98a-0545-4f1a-8623-5d2634be62cd_6_11zon.webp',
        },
        {
            name: 'Pistons',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/PISTONS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/055e5524-caa5-494f-94d2-8b434217cfdc_16_11zon.webp',
        },
        {
            name: 'Raptors',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/RAPTORS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/e2fff7a9-7db7-4cda-b1ac-6a744bfbba53_19_11zon.webp',
        },
        {
            name: 'Rockets',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/ROCKETS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/7c75cfa2-4013-424f-b33f-600d39dda6b5_13_11zon.webp',
        },
        {
            name: 'Sixers',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/SIXERS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/7035b1da-6f77-419e-86ff-75e2c5754dd5_25_11zon.webp',
        },
        {
            name: 'Spurs',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/SPURS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/d705b0d6-9371-4961-95cc-eca8bc9991e7_2_11zon.webp',
        },
        {
            name: 'Suns',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/SUNS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/d19e64e6-642f-4a12-97a9-15ee6c8a6c74_3_11zon.webp',
        },
        {
            name: 'T-Wolves',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/T-WOLVES.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/d6cbf58a-6385-4c8c-bc44-3f0c38606909_8_11zon.webp',
        },
        {
            name: 'Thunder',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/THUNDER.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/0ff623f6-c85e-4933-8226-6b58a7f61aa6_7_11zon.webp',
        },
        {
            name: 'Warriors',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/WARRIORS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/b67f947b-2640-42be-89b5-2afba56b13c1_12_11zon.webp',
        },
        {
            name: 'Wizards',
            photo: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/WIZARDS.webp',
            photoDark: 'https://jumphibucket.s3.us-east-2.amazonaws.com/NBATEAMS/dark/c562c990-4dc1-4ef5-83ff-700151d18abc_17_11zon.webp',
        },
    ], []);

    //animatedScaleDots
    const animatedScaleDots = (index: any) => useAnimatedStyle(() => ({
        transform: [
            {
                scale: withSpring(actualIndex === index ? 1.8 - positionDots.value : 1, {
                    damping: 20,
                    stiffness: 90,
                    mass: 0.5,
                    overshootClamping: false,
                    restDisplacementThreshold: 0.1,
                    restSpeedThreshold: 0.1,
                })
            }
        ]
    }))

    //animatedScale
    const animateScale = useAnimatedStyle(() => ({
        transform: [
            {
                scale: withSpring(1 - positionMove.value, {
                    damping: 20,
                    stiffness: 90,
                    mass: 0.5,
                    overshootClamping: false,
                    restDisplacementThreshold: 0.1,
                    restSpeedThreshold: 0.1,
                })
            }
        ]
    }))

    const handleSelectTeam = (team: Team) => {

        if (teamsLiked!.includes(team.name)) {
            setRegisterData({
                teamsLiked: teamsLiked!.filter((t) => t !== team.name)
            })
        } else {
            setRegisterData({ teamsLiked: [...teamsLiked!, team.name] })
        }
    }

    const Pages = [
        {
            key: 'page-1',
            title: 'Page 1',
            render: () => <PagerTeamList
                animateScale={animateScale}
                NBA_TEAMS={NBA_TEAMS.slice(0, 9)}
                functionSelectTeam={(team) => handleSelectTeam(team)}
            />
        },
        {
            key: 'page-2',
            title: 'Page 2',
            render: () => <PagerTeamList
                animateScale={animateScale}
                NBA_TEAMS={NBA_TEAMS.slice(9, 18)}
                functionSelectTeam={(team) => handleSelectTeam(team)}
            />
        },
        {
            key: 'page-3',
            title: 'Page 3',
            render: () => <PagerTeamList
                animateScale={animateScale}
                NBA_TEAMS={NBA_TEAMS.slice(18, 27)}
                functionSelectTeam={(team) => handleSelectTeam(team)}
            />
        },
        {
            key: 'page-4',
            title: 'Page 3',
            render: () => <PagerTeamList
                animateScale={animateScale}
                NBA_TEAMS={NBA_TEAMS.slice(27)}
                functionSelectTeam={(team) => handleSelectTeam(team)}
            />
        }
    ]

    const ItemBadge: FunctionComponent<{ team: string }> = memo(({ team }) => {
        return (
            <Animated.View
                entering={PinwheelIn}
                exiting={PinwheelOut}
                style={{
                    padding: 10,
                    paddingHorizontal: 20,
                    borderRadius: 7,
                    backgroundColor: '#F36E46',
                }}
            >
                <Text
                    style={{
                        color: '#fff',
                        fontSize: isTablet ? 40 : 20,
                        fontFamily: 'BarlowCondensed-Regular',

                    }}
                >
                    {team}
                </Text>
            </Animated.View>
        )
    }, (prevProps, nextProps) => prevProps.team === nextProps.team);

    return (
        <View style={styles.container}>
            <PagerView
                style={{ flex: 9 }}
                initialPage={0}
                onPageScroll={(e) => {
                    console.log(e.nativeEvent)
                    positionDots.value = e.nativeEvent.offset
                    setActualIndex(e.nativeEvent.position)
                    if (e.nativeEvent.offset <= 0.3) {
                        positionMove.value = e.nativeEvent.offset
                    }
                }}
            >
                {
                    Pages.map((page, index) => (
                        <View key={index}>
                            {page.render()}
                        </View>
                    ))
                }
            </PagerView>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >
                {
                    teamsLiked!.map((team, index) => (
                        <ItemBadge key={index} team={team} />
                    ))
                }
            </ScrollView>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1
            }}>
                {
                    Pages.map((page, index) => (
                        <Animated.View
                            key={index}
                            style={[{
                                width: 10,
                                height: 10,
                                borderRadius: 5,
                                backgroundColor: actualIndex === index ? '#F36E46' : '#979797',
                                margin: 5,
                            }, animatedScaleDots(index)]}
                        />
                    ))
                }
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 9
    },
    scrollContainer: {
        flexGrow: 1,
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        paddingHorizontal: 10,
    }
})

export default PagerNBATeams;
