import {FunctionComponent} from 'react';
import {CardCustomProps} from '../../../infrastructure/interfaces/components/global/CardCustom';
import {Touchable, TouchableOpacity} from 'react-native';

const CardCustom: FunctionComponent<CardCustomProps> = ({
  children,
  width = 0,
  height = 0,
  borderWith = 0,
  style = {},
  touchable = false,
  onPress = () => {},
  backgroundColor = 'white',
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      disabled={!touchable}
      onPress={onPress}
      style={{
        backgroundColor: backgroundColor,
        width: width,
        height: height,
        borderWidth: borderWith,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        ...style,
      }}>
      {children}
    </TouchableOpacity>
  );
};

export default CardCustom;
