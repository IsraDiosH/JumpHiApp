import React, { FunctionComponent, memo, useEffect, useMemo, useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View, Modal, ScrollView } from "react-native";
import PagerView from "react-native-pager-view";
import Animated, { PinwheelIn, PinwheelOut, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import useResponsive from "../../hooks/useResponsive";
import ButtonLinear from "../../components/global/ButtonLinear";
import { useTheme } from "../../hooks/useTheme";

interface Team {
  name: string;
  photo: string;
  photoDark?: string;
}

interface TeamSelectorProps {
  visible: boolean;
  currentTeams: string[];
  onClose: () => void;
  onSave: (teams: string[]) => void;
}

const TeamSelector: FunctionComponent<TeamSelectorProps> = ({
  visible,
  currentTeams = [],
  onClose,
  onSave
}) => {
  const [selectedTeams, setSelectedTeams] = useState<string[]>(currentTeams);
  const [actualIndex, setActualIndex] = useState<number>(0);
  const positionMove = useSharedValue(0);
  const positionDots = useSharedValue(0);
  const { isTablet } = useResponsive();
  const theme = useTheme();
  const mountedRef = useRef(false);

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

  useEffect (() => {
    setTimeout(() => {
      mountedRef.current = true;
    }, 100);
  }, []);

  useEffect(() => {
    if (visible) {
      const dividedTeams = currentTeams.flatMap(team => team.split(',').map(t => t.trim()));
      setSelectedTeams(dividedTeams);
    }
  }, [visible, currentTeams]);

  const handleSelectTeam = (team: string) => {
    setSelectedTeams(prev => 
      prev.includes(team) 
        ? prev.filter(t => t !== team) 
        : [...prev, team]
    );
  };

  const handleSave = () => {
    onSave(selectedTeams);
    onClose();
  };

  const animatedScaleDots = (index: number) => useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(actualIndex === index ? 1.8 - positionDots.value : 1, {
          damping: 20,
          stiffness: 90,
        })
      }
    ]
  }));

  const animateScale = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(1 - positionMove.value, {
          damping: 20,
          stiffness: 90,
        })
      }
    ]
  }));

  const TeamsPerPage = 9; // Número de equipos por página

  const Pages = useMemo(() => {
    const totalPages = Math.ceil(NBA_TEAMS.length / TeamsPerPage); // Calcula el número total de páginas
    return Array.from({ length: totalPages }, (_, index) => {
      const start = index * TeamsPerPage;
      const end = start + TeamsPerPage;
      return {
        key: `page-${index + 1}`,
        render: () => (
          <PagerTeamList
            NBA_TEAMS={NBA_TEAMS.slice(start, end)} // Fragmento de equipos para esta página
            selectedTeams={selectedTeams}
            onSelectTeam={handleSelectTeam}
            animateScale={animateScale}
          />
        ),
      };
    });
  }, [NBA_TEAMS, selectedTeams, animateScale]);

  const ItemBadge: FunctionComponent<{ team: string }> = memo(({ team }) => (
    <Animated.View
      entering={PinwheelIn}
      exiting={PinwheelOut}
      style={styles.badge}
    >
      <Text style={[styles.badgeText, { fontSize: isTablet ? 20 : 14 }]}>
        {team}
      </Text>
    </Animated.View>
  ));

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
        <View style={[styles.modalContent, { 
          backgroundColor: 'transparent',
          borderColor: 'transparent',
        }]}>
          <Text style={[styles.modalTitle, { 
           // color: theme.dark ? '#fff' : '#000',
            fontSize: isTablet ? 50 : 40,
          }]}>
            Select Your Favorite Teams
          </Text>

          {/* Pager View con equipos */}
          <PagerView
            style={styles.pagerView}
            initialPage={0}
            onPageScroll={(e) => {
              positionDots.value = e.nativeEvent.offset;
              setActualIndex(e.nativeEvent.position);
              if (e.nativeEvent.offset <= 0.3) {
                positionMove.value = e.nativeEvent.offset;
              }
            }}
          >
            {Pages.map((page, index) => (
              <View key={index}>{page.render()}</View>
            ))}
          </PagerView>

          {/* Equipos seleccionados */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.selectedTeamsContainer}
          >
            {selectedTeams.map((team, index) => (
              <ItemBadge key={index} team={team} />
            ))}
          </ScrollView>

          {/* Puntos indicadores */}
          <View style={styles.dotsContainer}>
            {Pages.map((_, index) => (
              <Animated.View
                key={index}
                style={[styles.dot, animatedScaleDots(index)]}
              />
            ))}
          </View>

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <ButtonLinear
              colors={['#F36E46', '#FF563D']}
              borderRadius={7}
              text="SAVE"
              width="100%"
              height={50}
              textSize={18}
              onPress={handleSave}
            />
            
            <TouchableOpacity 
              onPress={onClose}
              style={styles.cancelButton}
            >
              <Text style={{ color: '#F36E46' }}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const PagerTeamList = ({ NBA_TEAMS, selectedTeams, onSelectTeam, animateScale }) => (
  <View style={styles.teamListContainer}>
    {NBA_TEAMS.map((team, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => onSelectTeam(team.name)}
        style={[
          styles.teamItem,
          selectedTeams.includes(team.name) && styles.selectedTeamItem
        ]}
      >
        <Animated.Image
          source={{ uri: team.photo }}
          style={[
            styles.teamImage,
            animateScale,
            selectedTeams.includes(team.name) && { borderColor: '#F36E46' }
          ]}
        />
        <Text style={styles.teamName}>{team.name}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  modalContent: {
    width: '95%',
    maxHeight: '95%',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalTitle: {
    fontFamily: 'BarlowCondensed-Bold',
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
    color: '#F36E46',
  },
  pagerView: {
    height: 300,
  },
  teamListContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
  },
  teamItem: {
    alignItems: 'center',
    margin: 10,
    width: 80,
  },
  selectedTeamItem: {
    opacity: 0.8,
  },
  teamImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  teamName: {
    marginTop: 5,
    fontFamily: 'BarlowCondensed-Regular',
    fontSize: 14,
    textAlign: 'center',
    color: '#fff',
  },
  selectedTeamsContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
    minHeight: 50,
  },
  badge: {
    padding: 8,
    paddingHorizontal: 10,
    borderRadius: 7,
    backgroundColor: '#F36E46',
    marginHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontFamily: 'BarlowCondensed-Regular',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#979797',
    margin: 5,
  },
  buttonContainer: {
    marginTop: 15,
  },
  cancelButton: {
    padding: 10,
    alignItems: 'center',
  },
});

export default TeamSelector;