import { FunctionComponent } from "react";
import { Image, StyleSheet } from "react-native";
import Position from "../../screens/auth/register/Position";


const ProItem: FunctionComponent = () => {
    return (
        <Image
            source={require('../../assets/imgs/Hola.png')}
            resizeMode="contain"
            style={ style.ImageStyleMobile }
        />
    )
}

const style = StyleSheet.create ({
    ImageStyleMobile: {
        position: 'absolute',
        left: 150,
        zIndex: 1,
        width: 50,
        height: 35,
    },
    ImageStyleTablet: {
        position: 'absolute',
        left: 270,
        zIndex: 1,
        width: 50,
        height: 50,
    }
})

export default ProItem