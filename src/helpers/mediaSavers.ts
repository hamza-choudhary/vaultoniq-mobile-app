import ImageResizer from '@bam.tech/react-native-image-resizer';
import {CAMERA, GALLERY} from '@constants';
import RNFS from 'react-native-fs';
import {
  CameraOptions,
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

const TARGET_SIZE = 950 * 1024; // KB
const INITIAL_QUALITY = 90;
const MIN_QUALITY = 70;
const QUALITY_STEP = 5;
const MAX_COMPRESSION_ATTEMPTS = 10;
const MAX_DIMENSION = 1280;
const MIN_DIMENSION = 720;
const MIN_ACCEPTABLE_SIZE = 50 * 1024; // KB

type Dimensions = {
  width: number;
  height: number;
};

type DispatchPayload = {
  label: string;
  url: string;
};

type Dispatch = (action: {type: string; payload: DispatchPayload}) => void;

export async function saveImage(
  sourceType: string,
  label: string,
  dispatch: Dispatch,
  dispatchType: string,
) {
  const options: CameraOptions = {
    mediaType: 'photo',
    includeBase64: false,
    quality: 1,
    includeExtra: false,
  };

  let response: ImagePickerResponse;

  if (sourceType === CAMERA) {
    response = await launchCamera(options);
  } else if (sourceType === GALLERY) {
    response = await launchImageLibrary(options);
  } else {
    throw new Error('Invalid source type');
  }

  if (response.didCancel) {
    return;
  }

  if (response.errorCode) {
    throw new Error(`Image picker error: ${response.errorMessage}`);
  }

  const {
    uri,
    fileSize: originalSize,
    width,
    height,
  } = response.assets?.[0] || {};

  if (!uri || !width || !height || !originalSize) {
    throw new Error('No image selected or captured');
  }

  const compressedUri = await compressImage(uri, {width, height});

  const payload: DispatchPayload = {label, url: compressedUri};

  dispatch({type: dispatchType, payload});
}

async function compressImage(uri: string, {width, height}: Dimensions) {
  let currentUri = uri;
  let quality = INITIAL_QUALITY;
  let attempts = 0;

  const {width: scaledWidth, height: scaledHeight} = calculateScaledDimensions(
    width,
    height,
  );

  let fileStats = await RNFS.stat(currentUri);
  let fileSize = fileStats.size;

  if (fileSize <= TARGET_SIZE) {
    return currentUri;
  }

  while (
    fileSize > TARGET_SIZE &&
    quality >= MIN_QUALITY &&
    attempts < MAX_COMPRESSION_ATTEMPTS
  ) {
    try {
      const response = await ImageResizer.createResizedImage(
        currentUri,
        scaledWidth,
        scaledHeight,
        'JPEG',
        quality,
        0,
        undefined,
        false,
      );

      if (currentUri !== uri) {
        await RNFS.unlink(currentUri);
      }

      currentUri = response.uri;
      fileSize = response.size;
      quality -= QUALITY_STEP;
      attempts++;
    } catch (error) {
      throw error;
    }
  }

  if (fileSize > TARGET_SIZE) {
    throw new Error(
      `Unable to compress image below 950KB (final size: ${Math.round(
        fileSize / 1024,
      )}KB)`,
    );
  }

  if (fileSize < MIN_ACCEPTABLE_SIZE || quality < MIN_QUALITY) {
    throw new Error(
      `Compressed image quality too low (size: ${Math.round(
        fileSize / 1024,
      )}KB, quality: ${quality})`,
    );
  }

  return currentUri;
}

function calculateScaledDimensions(width: number, height: number): Dimensions {
  const aspectRatio = width / height;
  let newWidth = width;
  let newHeight = height;

  if (width > height && width > MAX_DIMENSION) {
    newWidth = MAX_DIMENSION;
    newHeight = Math.round(MAX_DIMENSION / aspectRatio);
  } else if (height > width && height > MAX_DIMENSION) {
    newHeight = MAX_DIMENSION;
    newWidth = Math.round(MAX_DIMENSION * aspectRatio);
  } else if (width === height && width > MAX_DIMENSION) {
    newWidth = newHeight = MAX_DIMENSION;
  }

  if (newWidth < MIN_DIMENSION || newHeight < MIN_DIMENSION) {
    throw new Error(
      `Image dimensions too small: ${newWidth}x${newHeight} (min ${MIN_DIMENSION}px)`,
    );
  }

  return {width: Math.round(newWidth), height: Math.round(newHeight)};
}
