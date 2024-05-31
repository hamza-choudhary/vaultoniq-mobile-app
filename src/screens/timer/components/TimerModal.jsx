import {StyleSheet, Text, View, TouchableOpacity, Modal} from 'react-native';
import {AppButton} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants/ui';

const TimerModal = ({
  modalVisible,
  setModalVisible,
  handlePressModalNo,
  handlePressModalYes,
  text,
  jobData,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>{text}</Text>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.modalNoBtn}
              onPress={handlePressModalNo}>
              <Text style={styles.modalNoBtnText}>No</Text>
            </TouchableOpacity>
            <AppButton
              btnText={'Yes'}
              width={'40%'}
              onPress={handlePressModalYes}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TimerModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: COLORS.BG_BASE,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modalText: {
    marginBottom: 15,
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    textAlign: 'center',
  },

  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    width: '80%',
  },
  modalNoBtnText: {
    fontSize: FONT_SIZE.BASE_MD,
    fontFamily: FONTS.BASE,
    color: COLORS.WHITE,
  },
});
