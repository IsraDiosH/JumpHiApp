import { Scroll } from "lucide-react-native";
import { FunctionComponent, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { ShoeItemProps } from "../../../infrastructure/interfaces/components/kicks/itemShoes";
import ItemShoes from "../../components/kicks/ShoeItem";
import { getKicks } from "../../../actions/application/application";
import {  KickType } from "../../../infrastructure/interfaces/https/kicks";
import ReturnButtn from "../../components/global/ReturnButtom";
import HeaderStrike from "../../components/home/Header";
import { useTheme } from "../../hooks/useTheme";

const Kicks : FunctionComponent = () => {
    

      const [kicks, setKicks] = useState<Array<ShoeItemProps>>();
      const [error, setError] = useState<string | null>(null);
      const {theme} = useTheme();

      useEffect(() => {
        const fetchKicks = async () => {
          try {
            const response = await getKicks();
            if (response.status === 200) {
                
                console.log(response.data);
              setKicks(response.data);
              console.log(kicks);
            } else {
              setError('Failed to fetch kicks');
            }
          } catch (err) {
            console.log(err);
            setError('An error occurred while fetching kicks');
          }
        };
        fetchKicks();
      }, []);

      
    return (
        <SafeAreaView style={[styles.container,{backgroundColor:theme.backgroundUniversal}]}>
           <ReturnButtn/>
            <View style={styles.header}>
                <Text style={[styles.jumpText,{color:theme.textSecondary}]}>
                    JUMP
                </Text>
                <Text style={[styles.kicksText,{color:theme.textSecondary}]}>
                    KICKS
                </Text>
            </View>
            <ScrollView style={styles.scrollView}>
                <View  style={styles.shoeGrid}>
                    {kicks?.map(shoe => (
                        <ItemShoes {...shoe} key={shoe._id} />
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
export default Kicks;

const styles = StyleSheet.create({
    container : {
        flex : 1,
    },
    header:{
        flexDirection: 'row',
        paddingHorizontal: 20,
        alignItems: 'center',
        alignSelf: 'center',
    },
    jumpText: {
        fontSize: 50,
        fontWeight: 'bold',
        fontFamily:'BarlowCondensed-Medium',
        fontStyle: 'italic',
    },
    kicksText: {
        fontSize: 50,
        fontFamily:'BarlowCondensed-Regular',
        fontStyle: 'italic',
    },
    scrollView: {
        flex: 1
    },
    shoeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 10,
    },
    
})