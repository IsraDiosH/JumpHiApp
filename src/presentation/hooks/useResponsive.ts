import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * Hook para obtener las dimensiones del dispositivo y los paddings seguros para la pantalla.
 * 
 * @returns {Object} - Object with the following properties:
 * - pBottom: number - Bottom padding
 * - pTop: number - Top padding
 * - pLeft: number - Left padding
 * - pRight: number - Right padding
 * - dWidth: number - Device width
 * - dHeight: number - Device height
 * - isTablet: boolean - True if the device is a tablet
 */

const useResponsive = () => {

    const { bottom, top, left, right } = useSafeAreaInsets();
    const { width, height }= useWindowDimensions();

    const isTablet = width >= 768;
    

    return {
        pBottom: bottom,
        pTop: top,
        pLeft: left,
        pRight: right,
        dWidth: width,
        dHeight: height,
        isTablet,

    }

}

export default useResponsive;