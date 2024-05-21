import PropTypes from 'prop-types';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';
import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MID_SPACING,
} from '../../../utils/ui-constants';

export default function ExteriorImgUploadSheet({
  refRBSheet,
  cameraOnPress,
  galleryOnPress,
}) {
  return (
    <View>
      <RBSheet
        ref={refRBSheet}
        customStyles={{
          wrapper: {
            backgroundColor: 'transparent',
          },
          draggableIcon: {
            backgroundColor: '#000',
          },
        }}
        customModalProps={{
          animationType: 'slide',
          statusBarTranslucent: true,
        }}
        height={hp(50)}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={styles.container}>
          <Text style={styles.title}>Add image</Text>
          <TouchableOpacity style={styles.button} onPress={cameraOnPress}>
            <FA6Icon
              name="camera"
              size={hp('2.75%')}
              color={COLORS.LIGHT_GREY}
            />
            <Text style={styles.imageUploadOptionsText}>Take picture</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.button} onPress={galleryOnPress}>
            <FontAwesome
              name="image"
              size={hp('2.75%')}
              color={COLORS.LIGHT_GREY}
            />
            <Text style={styles.imageUploadOptionsText}>
              Upload from gallery
            </Text>
          </TouchableOpacity>
        </View>
      </RBSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: MID_SPACING,
    backgroundColor: COLORS.BG_DARK,
  },
  title: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
    marginVertical: 8,
    marginBottom: 25,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.LIGHT_GREY,
    marginVertical: 12,
  },
  imageUploadOptionsText: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});

ExteriorImgUploadSheet.propTypes = {
  refRBSheet: PropTypes.object,
  cameraOnPress: PropTypes.func,
  galleryOnPress: PropTypes.func,
  label: PropTypes.string,
};
