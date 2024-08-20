import {COLORS, DEFAULT_BORDER_RADIUS} from '@constants';
import PropTypes from 'prop-types';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Entypo';

export function AppModal({showModal, closeModal, containerStyle, children}) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showModal}
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.overlay}>
          <View style={[styles.content, containerStyle]}>
            <TouchableOpacity onPress={closeModal} style={styles.crossBtn}>
              <Icon name="cross" size={28} color={COLORS.WHITE} />
            </TouchableOpacity>
            {children}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: COLORS.BG_BASE,
    width: wp(90),
    height: hp(50),
    padding: 20,
    borderRadius: DEFAULT_BORDER_RADIUS,
    elevation: 5,
  },
  crossBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
});

AppModal.propTypes = {
  showModal: PropTypes.bool,
  closeModal: PropTypes.func,
  containerStyle: PropTypes.object,
  children: PropTypes.node,
};
