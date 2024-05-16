import React from 'react';
import {Text} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

import {RO_GOOD, RO_OVERTIME, RO_WARNING} from '../constants/constants';
import {COLORS} from '../utils/ui-constants';

export function getStatusIconAndColor(status) {
  let Icon = <Text>XX</Text>;
  let iconBackground;
  const iconSize = 20;

  if (status === RO_GOOD) {
    Icon = <FontAwesome6 name="check" size={iconSize} color={COLORS.WHITE} />;
    iconBackground = COLORS.GREEN;
  } else if (status === RO_WARNING) {
    Icon = <Feather name="clock" size={iconSize} color={COLORS.WHITE} />;
    iconBackground = COLORS.YELLOW;
  } else if (status === RO_OVERTIME) {
    Icon = <Entypo name="flag" size={iconSize} color={COLORS.BLACK} />;
    iconBackground = COLORS.RED;
  }

  return {Icon, iconBackground};
}
