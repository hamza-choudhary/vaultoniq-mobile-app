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
  GREEN: '#4C9945',
  YELLOW: '#E6C72E',
  RED: '#BF3030',
  GREY: '#707070',
  BLUE: '#2985D1',
  NAVY_BLUE: '#405880',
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
  BG_BASE: '#31333B',
  BG_LIGHT: '#31333a',
  BG_MID: '#2a2b31',
  BG_DARK: '#151719',
  TEXT_SECONDARY: '#5b5c62',
  LIGHT_GREY: '#ACADB2',
  CAR_CHART_ACTIVE: '#48723A',
  BAR_BLACK_GRADIENT: ['#232429', '#1A1A1E', '#16161A'],
  BAR_GREEN_GRADIENT: ['#61964f', '#397332'],
  LOADING_SPINNER: '#2780C9',
  LOADING_SPINNER_OVERLAY: 'rgba(255, 255, 255, 0.7)',
};
