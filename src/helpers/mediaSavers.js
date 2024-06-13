import {CAMERA, GALLERY} from '@constants';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

export async function saveImage(sourceType, label, dispatch, dispatchType) {
  let response;

  const options = {
    storageOptions: {
      skipBackup: true,
      path: 'images',
    },
    mediaType: 'photo',
    includeBase64: false,
    quality: 0.25,
  };

  if (sourceType === CAMERA) {
    response = await launchCamera(options);
  } else if (sourceType === GALLERY) {
    response = await launchImageLibrary(options);
  } else {
    throw new Error('Invalid source type');
  }

  if (response.errorCode) {
    throw new Error(response.errorMessage);
  }

  if (response.didCancel) {
    return;
  }

  const payload = {
    label: label,
    url: response.assets[0].uri,
  };

  dispatch({type: dispatchType, payload});
}

({paylod}) => {
  console.log(payload)
}