import React, { FunctionComponent } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme";
import type { PlanItem } from "../../../../infrastructure/interfaces/https/leaderboard";
import { ChartNoAxesColumnDecreasingIcon, PersonStandingIcon } from "lucide-react-native";

interface CardKnownPlanProps extends Pick<PlanItem, 'difficulty' | 'skillsRequired'> { }

const CardKnownPlan: FunctionComponent<CardKnownPlanProps> = ({ difficulty, skillsRequired }) => {

    const { theme, dark } = useTheme();

    return (
        <View style={[styles.cardKnown, {
            backgroundColor: dark ? '#1E1E1E' : '#D9D9D9',
        }]}>
            <Text style={[styles.title, { color: theme.text }]}>
                WHAT TO KNOW
            </Text>
            <View style={{ gap: 15, width: '100%' }}>
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                    <ChartNoAxesColumnDecreasingIcon
                        size={30}
                        stroke={theme.primary}
                        style={{
                            backgroundColor: '#AAAAAA',
                            borderRadius: 10,
                            padding: 5,

                        }}
                    />
                    <Text style={[styles.textIndicator, { color: theme.textSecondary }]}>
                        Level
                    </Text>
                    <Text style={[styles.textValue, { color: theme.text, paddingLeft: 50, flex: 1 }]}>
                        {difficulty || 'Unknown'}
                    </Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', width: '100%', }}>
                    <PersonStandingIcon
                        size={30}
                        stroke={theme.primary}
                        style={{
                            backgroundColor: '#AAAAAA',
                            borderRadius: 10,
                            padding: 5,

                        }}
                    />
                    <Text style={[styles.textIndicator, { color: theme.textSecondary }]}>
                        Skills
                    </Text>
                    <Text numberOfLines={5} style={[styles.textValue, { color: theme.text, paddingLeft: 50, flex: 1 }]}>
                        {skillsRequired.map(skill => skill).join(', ') || 'Unknown'}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 35,
        fontFamily: 'BarlowCondensed-Medium',
        fontWeight: '500',
    },
    cardKnown: {
        width: '100%',
        padding: 20,
        borderRadius: 10,
        height: 'auto',
        gap: 15
    },
    textIndicator: {
        fontSize: 18,
        fontFamily: 'BarlowCondensed-Regular',
    },
    textValue: {
        fontSize: 18,
        fontFamily: 'BarlowCondensed-Medium',
    }
});

export default CardKnownPlan;
