import React, { FunctionComponent } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { HeaderReturnProps } from '../../../infrastructure/interfaces/components/global/HeaderReturn';
import useResponsive from '../../hooks/useResponsive';

const HeaderReturn: FunctionComponent<HeaderReturnProps> = ({ onPress, text = 'Return', color = '#F06F49' }): React.JSX.Element => {

    const { isTablet } = useResponsive();

    return (
        <View
            style={{
                width: '100%',
                height: isTablet ? 60 : 40,
                justifyContent: 'center',
            }}
        >
            <TouchableOpacity
                style={{
                    left: '1%',
                    width: '20%',
                    height: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
                onPress={onPress}
            >
                <View style={{ flexDirection: 'row', marginTop: '2%' }}>
                    <Text
                        style={{
                            color: color,
                            paddingHorizontal: 5,
                            paddingTop: 3
                        }}
                    >
                        {text}
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

export default HeaderReturn;
