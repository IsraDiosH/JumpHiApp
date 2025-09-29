import React, { FunctionComponent } from "react";
import { TouchableOpacity, View } from "react-native";
import { Team } from "./PagerNBATeams";
import Animated from "react-native-reanimated";
import { Image } from "react-native";
import useResponsive from "../../hooks/useResponsive";
import useAuthStore from "../../store/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { PagerTeamListProps } from "../../../infrastructure/interfaces/components/register/registerInterfaces";


const PagerTeamList: FunctionComponent<PagerTeamListProps> = ({
    animateScale,
    NBA_TEAMS,
    functionSelectTeam
}) => {

    const { isTablet } = useResponsive();
    const teamsLiked = useAuthStore(state => state.register?.teamsLiked);
    const theme = useTheme();

    return (
        <View
            style={[{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                alignItems: 'center',
                flexWrap: 'wrap',
                width: '100%',
                height: '100%',
                padding: 10,
                gap: 10
            }]}
        >
            {
                NBA_TEAMS.map((team, index) => (
                    <Animated.View
                        style={[{
                            backgroundColor: theme.dark ? '#000' : '#fff',
                            borderRadius: 7,
                            borderColor: '#F36E46',
                            borderWidth: teamsLiked!.includes(team.name) ? 3 : 1,
                            shadowColor: theme.dark ? '#fff' : '#000',
                            width: isTablet ? 220 : 110,
                            height: isTablet ? 220 : 110,
                            shadowOffset: {
                                width: 0,
                                height: 2,
                            },
                            shadowOpacity: teamsLiked!.includes(team.name) ? 1.25 : 0,
                            shadowRadius: 3.84,
                            elevation: teamsLiked!.includes(team.name) ? 5 : 0,
                            overflow: 'hidden', 
                        }, animateScale]}
                        key={index}>
                        <TouchableOpacity
                            onPress={() => functionSelectTeam(team)}
                            style={{ overflow: 'hidden', borderRadius: 7 }}
                        >
                            <Image
                                source={{ uri: theme.dark ? team.photoDark : team.photo }}
                                style={{ 
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: 7,
                                    transform: [{ scale: 1.4 }],
                                }}
                                resizeMode="cover"
                            />
                        </TouchableOpacity>

                    </Animated.View>
                ))
            }
        </View>
    );
};

export default PagerTeamList;
