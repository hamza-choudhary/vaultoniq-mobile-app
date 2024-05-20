import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {useRef} from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';

const ImageUploadOptionsSheet = ({
  refRBSheet,
  cameraOnPress,
  galleryOnPress,
}) => {
  return (
    <View>
      <RBSheet
        ref={refRBSheet}
        // useNativeDriver={true}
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
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={styles.imageUploadOptionsSheet}>
          <Text style={styles.imageUploadOptionsTitle}>Add image</Text>

          <TouchableOpacity
            style={styles.imageUploadOptionsContainer}
            onPress={cameraOnPress}>
            <FA6Icon name="camera" size={hp('2.75%')} color={COLORS.BLACK} />
            <Text style={styles.imageUploadOptionsText}>Take picture</Text>
          </TouchableOpacity>
          <View style={styles.imageUploadOptionsSeparator} />

          <TouchableOpacity
            style={styles.imageUploadOptionsContainer}
            onPress={galleryOnPress}>
            <FA6Icon name="camera" size={hp('2.75%')} color={COLORS.BLACK} />
            <Text style={styles.imageUploadOptionsText}>
              Upload from gallery
            </Text>
          </TouchableOpacity>
        </View>
      </RBSheet>
    </View>
  );
};

export default ImageUploadOptionsSheet;

const styles = StyleSheet.create({
  imageUploadOptionsSheet: {
    padding: MID_SPACING,
    gap: hp('2.5%'),
  },
  imageUploadOptionsTitle: {
    color: COLORS.BLACK,
    // fontSize: hp('2.5%'),
    marginBottom: hp('1.75%'),
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
  },
  imageUploadOptionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  imageUploadOptionsSeparator: {
    width: '100%',
    height: 1,
    backgroundColor: '#cecece',
  },
  imageUploadOptionsText: {
    // fontSize: hp('2.25%'),
    color: COLORS.BLACK,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
});
