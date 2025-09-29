import React, { FunctionComponent } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import TitleCreator from "../../../components/global/TitleCreator";
import useResponsive from "../../../hooks/useResponsive";
import { useTheme } from "../../../hooks/useTheme";
import { Bell, ChartLine, GitCommitVerticalIcon, Icon } from "lucide-react-native";
import ButtonLinear from "../../../components/global/ButtonLinear";


const Notifications: FunctionComponent = () => {
    
    const [loading, setLoading] = React.useState(false);
    const { pBottom, pTop, isTablet } = useResponsive();
    const theme = useTheme();
    
    const quotes = [
        {
            content: 'Training reminders',
            Icon: <Bell size={30}
            color={theme.dark ? '#fff' : '#F36E46'} />
        },
        {
            content: 'Motivational quotes',
            Icon: <GitCommitVerticalIcon size={30}
            color={theme.dark ? '#fff' : '#F36E46'} />
        },
        {
            content: 'Pro training tips',
            Icon: <ChartLine size={30}
            color={theme.dark ? '#fff' : '#F36E46'} />
        }
    ]
    
    return (
        <View style={[styles.container, { paddingBottom: pBottom + 10, paddingTop: pTop + 10 }]}>
            <TitleCreator
                title="Turn on training reminders"
                titleColor="#545454"
            />
            <View style={styles.containerContent}>
                <Image
                    source={require('../../../assets/signup/notifications.png')}
                    style={{
                        width: isTablet ? 600 : 350,
                        height: isTablet ? 200 : 150,
                        alignSelf: 'center',
                        borderRadius: 30
                    }}
                />
                <View style={styles.containerReminder}>
                    <Text
                        style={{
                            color: theme.dark ? '#fff' : '#545454',
                            fontSize: isTablet ? 40 : 20,
                            textAlign: 'center',
                            fontFamily: 'BarlowCondensed-Medium'
                        }}
                    >
                        We will only send you:
                    </Text>
                    {
                        quotes.map((quote, index) => (
                            <View key={index} style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                borderBottomColor: '#979797',
                                borderBottomWidth: 1,
                                gap: 10,
                                width: '90%',
                                marginVertical: 8,
                                padding: 5
                            }}>
                                <Icon iconNode={[]} />
                                <Text
                                    style={{
                                        color: theme.dark ? '#fff' : '#545454',
                                        fontSize: isTablet ? 30 : 18,
                                        fontFamily: 'BarlowCondensed-Medium'
                                    }}
                                >
                                    {quote.content}
                                </Text>
                            </View>
                        ))
                    }
                </View>
            </View>
            <View style={styles.containerButton}>
                {
                    loading && (
                        <ActivityIndicator />
                    )
                }
                {
                    !loading && (
                        <>
                            <ButtonLinear
                                colors={['#F36E46', '#FF563D']}
                                borderRadius={7}
                                text="Active Notifications"
                                width={isTablet ? '50%' : '80%'}
                                aling="center"
                                height={isTablet ? 80 : 55}
                                textSize={isTablet ? 40 : 25}
                                //onPress={hanldeActive}
                            />
                            <Pressable 
                                //onPress={handleSkip}
                            >
                                <Text
                                    style={{
                                        color: theme.dark ? '#fff' : '#545454',
                                        fontSize: isTablet ? 20 : 14,
                                        fontFamily: 'BarlowCondensed-Medium',
                                    }}
                                >
                                    not now
                                </Text>
                            </Pressable>
                        </>
                    )
                }
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerContent: {
        flex: 9,
        paddingTop: 40,
        alignItems: 'center',
    },
    containerReminder: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerButton: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    }
});

export default Notifications;
