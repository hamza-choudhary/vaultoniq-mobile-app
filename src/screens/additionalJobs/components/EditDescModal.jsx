import PropTypes from 'prop-types';

import {Modal, StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export function EditDescModal() {
  <Modal>
    <View styles={styles.container}></View>
  </Modal>;
}

const styles = StyleSheet.create({
  container: {height: hp(70), width: wp(70), flex: 1},
  // label: {
  //   fontFamily: FONTS.BASE,
  //   fontWeight: '500',
  //   color: COLORS.LIGHT_GREY,
  //   fontSize: FONT_SIZE.MEDIUM,
  // },
  // input: {
  //   borderRadius: DEFAULT_BORDER_RADIUS,
  //   borderColor: COLORS.GREY,
  //   borderWidth: 1,
  //   padding: 10,
  //   fontFamily: FONTS.BASE,
  //   fontWeight: '500',
  //   color: COLORS.WHITE,
  //   fontSize: FONT_SIZE.MEDIUM,
  //   flex: 1,
  // },
  // error: {fontFamily: FONTS.BASE, color: COLORS.RED, fontWeight: '500'},
  // borderRed: {borderColor: COLORS.RED},
  // colorRed: {color: COLORS.RED},
});

EditDescModal.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  isError: PropTypes.bool,
};
