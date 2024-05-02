import React, {useEffect, useState} from 'react';
import {
  Button,
  Dimensions,
  Image,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

export default function QRScreen() {


  useEffect(() => {
    let options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };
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
        // const updatedImages = [...images];
        // updatedImages.push({
        //   label: 'new label',
        //   url: response.assets[0].uri,
        // });
        // setImages(updatedImages);
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* {cameraOpen ? (
        <View style={styles.cameraContainer}>
          <Image
            source={{uri: 'data:image/jpeg;base64,'}}
            style={styles.cameraPreview}
          />
          <View style={styles.captureOverlay}>
            <View style={styles.captureSquare} />
            <Button title="Capture" onPress={() => takePicture()} />
          </View>
        </View>
      ) : (
        <Button title="Open Camera" onPress={() => setCameraOpen(true)} />
      )}
      {image && <Image source={image} style={styles.capturedImage} />} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraContainer: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  cameraPreview: {
    flex: 1,
  },
  captureOverlay: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureSquare: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: 'white',
    marginBottom: 30,
  },
  capturedImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
});
