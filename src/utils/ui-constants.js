import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

export const DEFAULT_BORDER_RADIUS = hp(1.25);
export const MID_BORDER_RADIUS = hp(0.75);
export const MID_SPACING = hp(2.25);

export const FONT_SIZE = {
  BASE: hp(1.6),
  BASE_MD: hp(1.75),
  MEDIUM: hp(2),
  LARGE: hp(2.4),
  XL: hp(2.75),
};

export const FONTS = {
  BASE: 'Montserrat-VariableFont_wght',
  LIGHT: 'Poppins-Light',
  BOLD: 'Poppins-Bold',
  // BOLD: 'FiraCodeNerdFont-Bold',
};
export const COLORS = {
  WHITE: '#FFFFFF',
  BLACK: '#151619',
  GREEN: '#638d50',
  YELLOW: '#d7b85a',
  RED: '#9f302a',
  GREY: '#5b5c62',
  BLUE: '#2C70B1',
  PRIMARY: '#447ec3',
  SELECTED_BLUE: '#405880',
  TAB_ACTIVE_COLOR: '#2780C9',
  TAB_DISABLE_COLOR: '#5b5c62',
  DEFAULT_BORDER: '#707070',
  ICON_BG_WORK_COMPLETED: '#638d50',
  ICON_BG_WORK_INPROGRESS: '#d7b85a',
  ICON_BG_WORK_STOPPED: '#9f302a',
  ICON_WORK_COMPLETED: '#fff',
  ICON_WORK_INPROGRESS: '#000',
  ICON_WORK_STOPPED: '#fff',
  BG_BASE: '#30333a',
  BG_LIGHT: '#31333a',
  BG_MID: '#2a2b31',
  BG_DARK: '#151719',
  TEXT_SECONDARY: '#5b5c62',
  LIGHT_GREY: '#ACADB2',
  CAR_CHART_ACTIVE: '#48723A',
  ERROR: '#dc2626',
};
