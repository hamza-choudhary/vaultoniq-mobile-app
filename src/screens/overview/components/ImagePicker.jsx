import {ImageUploadSheet} from '@common/components';
import {
  CAMERA,
  COLORS,
  DEFAULT_BORDER_RADIUS,
  GALLERY,
  MESSAGES,
} from '@constants';
import {saveImage} from '@helpers';
import PropTypes from 'prop-types';
import {useRef} from 'react';
import {Alert, StyleSheet, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';

export function ImagePicker({url, changeHandler}) {
  const refRBSheet = useRef();

  function pressHandler() {
    if (!url || url?.startsWith('file')) {
      refRBSheet.current.open();
      return;
    }

    Alert.alert(MESSAGES.ARE_YOU_SURE, MESSAGES.DELETE_PREVIOUS_PICTURE, [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          refRBSheet.current.open();
        },
      },
    ]);
  }

  async function selectImageHandler(sourceType) {
    try {
      await saveImage(
        sourceType,
        null,
        ({payload}) => changeHandler(payload.url),
        null,
      );
    } catch (err) {
      Toast.show({
        type: 'error',
        text2: err?.message || MESSAGES.ERROR_SELECT_IMAGE,
      });
    } finally {
      refRBSheet.current.close();
    }
  }

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={pressHandler}>
        <FastImage
          style={styles.img}
          source={{
            uri: url,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}>
          {!url && (
            <View style={styles.add}>
              <Icon name="add-circle" size={35} color={COLORS.WHITE} />
            </View>
          )}
        </FastImage>
      </TouchableOpacity>
      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={() => selectImageHandler(CAMERA)}
        galleryOnPress={() => selectImageHandler(GALLERY)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: wp(27),
    height: wp(27),
    borderRadius: DEFAULT_BORDER_RADIUS,
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderColor: COLORS.GREY,
    borderWidth: 1,
  },
  add: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});

ImagePicker.propTypes = {
  url: PropTypes.string,
  changeHandler: PropTypes.func,
};
