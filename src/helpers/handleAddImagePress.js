import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';

export const handleAddImagesPress = (mode, setData, refRBSheet) => {
  let options = {
    storageOptions: {
      skipBackup: true,
      path: 'images',
    },
  };
  if (mode === 'camera') {
    launchCamera(options, response => {
      console.log('Response = ', response);

      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.customButton) {
        console.log('User tapped custom button: ', response.customButton);
        alert(response.customButton);
      } else {
        // console.log('response', JSON.stringify(response));
        // console.log('response DATA === ', response.assets[0].uri);

        setData(prevData => ({
          ...prevData,
          imageUrl: response.assets[0].uri,
        }));
      }
    });
  } else if (mode === 'gallery') {
    ImagePicker.openPicker({
      // includeBase64: true, //accessible through img.data
    })
      .then(uploadedImage => {
        setData(prevData => ({
          ...prevData,
          imageUrl: uploadedImage.path,
        }));
      })
      .catch(err => console.log('no img upload err == ', err));
  } else {
    console.log('Incorrect image upload method');
  }

  // close bottom sheet after img upkoad
  refRBSheet.current.close();
};
