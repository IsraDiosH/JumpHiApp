import { useNavigation } from "@react-navigation/native";
import { FunctionComponent } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ReturnButtn:FunctionComponent = () => {
    const navigatin = useNavigation();
    return (
        <View style={style.container}>
            <TouchableOpacity onPress={() => navigatin.goBack()}>
                <Text style={style.text}>Return</Text>
            </TouchableOpacity>
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        padding: 5
    },
    text:{
        color: '#F36E46',
        fontSize: 16,
        fontFamily: 'BarlowCondensed-Regular',
        fontStyle: 'italic'
    }
})

export default ReturnButtn;