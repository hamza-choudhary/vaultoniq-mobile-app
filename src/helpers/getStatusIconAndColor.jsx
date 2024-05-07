import React from 'react';
import {Text} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {
  WORK_COMPLETED,
  WORK_INPROGRESS,
  WORK_STOPPED,
} from '../constants/constants';
import {COLORS} from '../utils/ui-constants';

export function getStatusIconAndColor(status) {
  let Icon = <Text>XX</Text>;
  let iconBackground;
  const iconSize = 20;

  if (status === WORK_COMPLETED) {
    Icon = (
      <FontAwesome6
        name="check"
        size={iconSize}
        color={COLORS.ICON_WORK_COMPLETED}
      />
    );
    iconBackground = COLORS.ICON_BG_WORK_COMPLETED;
  } else if (status === WORK_INPROGRESS) {
    Icon = (
      <Feather
        name="clock"
        size={iconSize}
        color={COLORS.ICON_WORK_INPROGRESS}
      />
    );
    iconBackground = COLORS.ICON_BG_WORK_INPROGRESS;
  } else if (status === WORK_STOPPED) {
    Icon = (
      <Entypo name="flag" size={iconSize} color={COLORS.ICON_WORK_STOPPED} />
    );
    iconBackground = COLORS.ICON_BG_WORK_STOPPED;
  }

  return {Icon, iconBackground};
}
