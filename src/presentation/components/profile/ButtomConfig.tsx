import { useNavigation } from "@react-navigation/native"
import { Icon } from "lucide-react-native";
import { FunctionComponent } from "react"
import { StyleSheet, Text, TouchableOpacity } from "react-native"

const ButtonConfig: FunctionComponent = () => {

    const navigation = useNavigation();
    const navigateToSettings = () => {
        navigation.navigate('Settings' as never);
    }
    return (
            <TouchableOpacity
                onPress={navigateToSettings}
                style={style.buttonConfig}
            >
                <Text>Icon</Text>
            </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    buttonConfig: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1,
    }
})

export default ButtonConfig
