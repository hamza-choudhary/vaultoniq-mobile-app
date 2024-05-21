import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FA6Icon from 'react-native-vector-icons/FontAwesome6';

import {PHOTOS_INTERIOR} from '../constants/constants';
import {
  DUMMY_DROPDOWN_EXTERIOR,
  DUMMY_DROPDOWN_INTERIOR,
} from '../constants/dummy-data';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '../utils/ui-constants';
import Dropdown from './dropdown/Dropdown';
import ErrorMessage from './ErrorMessage';

const ImageUploadOptionsSheet = ({
  refRBSheet,
  cameraOnPress,
  galleryOnPress,
  category,
}) => {
  const [label, setLabel] = useState(null);
  const [error, setError] = useState('');

  const DROPDOWN_LABELS =
    category === PHOTOS_INTERIOR
      ? DUMMY_DROPDOWN_INTERIOR
      : DUMMY_DROPDOWN_EXTERIOR;

  function changeHandler(item) {
    setLabel(item.value);
    setError('');
    console.log(item);
  }

  function handleButtonPress(cameraHandler) {
    if (!label) {
      setError('* Label is required');
    } else {
      cameraHandler(label);
      setLabel(null);
    }
  }

  const isDisabled = !label;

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
        height={hp(50)}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={styles.container}>
          <View>
            <Text style={styles.title}>Select label</Text>
            <View style={styles.dropdownContainer}>
              <Dropdown
                changeHandler={changeHandler}
                value={label}
                data={DROPDOWN_LABELS}
                placeholder="Select Label"
                placeholderStyle={{color: COLORS.GREY}}
                maxHeight={hp(32)}
                search={true}
                searchPlaceholder="Search"
                inputSearchStyle={styles.inputSearchStyle}
                iconColor={COLORS.LIGHT_GREY}
                selectedTextStyle={{color: COLORS.WHITE}}
              />
            </View>
            <ErrorMessage message={error} />
          </View>

          <View>
            <Text style={styles.title}>Add image</Text>
            <TouchableOpacity
              // disabled={isDisabled}
              style={[styles.button, isDisabled && styles.disabledButton]}
              onPress={() => handleButtonPress(cameraOnPress)}>
              <FA6Icon
                name="camera"
                size={hp('2.75%')}
                color={isDisabled ? COLORS.GREY : COLORS.WHITE}
              />
              <Text
                style={[
                  styles.imageUploadOptionsText,
                  isDisabled && styles.disabledText,
                ]}>
                Take picture
              </Text>
            </TouchableOpacity>

            <View style={styles.separator} />

            <TouchableOpacity
              // disabled={isDisabled}
              style={[styles.button, isDisabled && styles.disabledButton]}
              onPress={() => handleButtonPress(galleryOnPress)}>
              <FontAwesome
                name="image"
                size={hp('2.75%')}
                color={isDisabled ? COLORS.GREY : COLORS.WHITE}
              />
              <Text
                style={[
                  styles.imageUploadOptionsText,
                  isDisabled && styles.disabledText,
                ]}>
                Upload from gallery
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </RBSheet>
    </View>
  );
};

export default ImageUploadOptionsSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_DARK,
    padding: MID_SPACING,
    gap: 20,
  },
  title: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.LARGE,
    marginVertical: 8,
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
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dropdown: {
    flex: 1,
  },
  label: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  inputSearchStyle: {
    color: COLORS.WHITE,
  },
  disabledText: {
    color: COLORS.GREY,
  },
});
