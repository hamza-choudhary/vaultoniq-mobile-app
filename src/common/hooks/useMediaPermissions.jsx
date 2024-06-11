import {useEffect, useState} from 'react';
import {Platform} from 'react-native';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';

export function useMediaPermissions() {
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [hasGalleryPermission, setHasGalleryPermission] = useState(null);

  const checkPermissions = async () => {
    let cameraPermissionResult, galleryPermissionResult;

    if (Platform.OS === 'ios') {
      cameraPermissionResult = await check(PERMISSIONS.IOS.CAMERA);
      galleryPermissionResult = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
    } else if (Platform.OS === 'android') {
      cameraPermissionResult = await check(PERMISSIONS.ANDROID.CAMERA);
      galleryPermissionResult = await check(
        PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
      );
    }

    setHasCameraPermission(cameraPermissionResult === RESULTS.GRANTED);
    setHasGalleryPermission(galleryPermissionResult === RESULTS.GRANTED);
  };

  const requestPermissions = async () => {
    let cameraPermissionResult, galleryPermissionResult;

    if (Platform.OS === 'ios') {
      cameraPermissionResult = await request(PERMISSIONS.IOS.CAMERA);
      galleryPermissionResult = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
    } else if (Platform.OS === 'android') {
      cameraPermissionResult = await request(PERMISSIONS.ANDROID.CAMERA);
      galleryPermissionResult = await request(
        PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
      );
    }

    setHasCameraPermission(cameraPermissionResult === RESULTS.GRANTED);
    setHasGalleryPermission(galleryPermissionResult === RESULTS.GRANTED);
  };

  useEffect(() => {
    checkPermissions();
  }, []);

  return {hasCameraPermission, hasGalleryPermission, requestPermissions};
}
