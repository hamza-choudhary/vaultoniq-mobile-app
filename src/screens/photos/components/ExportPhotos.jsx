import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {isIOS} from '@utils';
import {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import RNBlobUtil from 'react-native-blob-util';
import RNFS from 'react-native-fs';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/Octicons';
import {zip} from 'react-native-zip-archive';

export function ExportPhotos() {
  const [downloadProgress, setDownloadProgress] = useState({});
  const [isDownloading, setIsDownloading] = useState(false);
  const {isLoading, data: job} = useJobData();

  const {ro_number: roNumber, images = []} = job;
  const urls = images.map(img => img.url);

  const pressHandler = async () => {
    if (isDownloading || isLoading) {
      return;
    }

    try {
      setIsDownloading(true);
      await downloadAndSaveZip({
        urls,
        roNumber,
        setProgress: setDownloadProgress,
      });
      Toast.show({type: 'success', text2: MESSAGES.SUCCESS_EXPORT});
    } catch (error) {
      Toast.show({type: 'error', text2: MESSAGES.ERROR_EXPORT});
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <TouchableOpacity
      disabled={isDownloading}
      onPress={pressHandler}
      style={styles.button}>
      {isDownloading ? (
        <Text style={styles.buttonText}>
          {calculateProgress(downloadProgress, urls.length)}%
        </Text>
      ) : (
        <Icon name="download" size={24} color={COLORS.WHITE} />
      )}
    </TouchableOpacity>
  );
}

async function downloadAndSaveZip({urls = [], roNumber = '', setProgress}) {
  setProgress({});
  const tempDir = `${RNBlobUtil.fs.dirs.CacheDir}/temp_images_${Date.now()}`;
  await RNBlobUtil.fs.mkdir(tempDir);

  const downloadImagePromises = urls.map((url, index) =>
    RNBlobUtil.config({
      path: `${tempDir}/ro_${roNumber}-image_${index + 1}.jpg`,
      fileCache: true,
    })
      .fetch('GET', url)
      .progress((received, total) => {
        setProgress(prev => ({
          ...prev,
          [index]: (received / total) * 100,
        }));
      }),
  );

  //? download images in parallel
  await Promise.all(downloadImagePromises);

  const zipFileName = `ro_${roNumber}_${Date.now()}.zip`;
  const permanentPath = isIOS()
    ? `${RNFS.DocumentDirectoryPath}/${zipFileName}`
    : `${RNFS.DownloadDirectoryPath}/${zipFileName}`;

  //? create and save zip file
  await zip(tempDir, permanentPath);

  //? remove the temporary cache directory
  await RNBlobUtil.fs.unlink(tempDir);
  setProgress(prev => {
    const newObj = {};
    Object.keys(prev).forEach(key => {
      newObj[key] = 100;
    });
    return newObj;
  });
}

function calculateProgress(progressObj, urlLength = 1) {
  const total = urlLength * 100;
  const sum = Object.values(progressObj).reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0,
  );
  console.log(sum, 'sum', ((sum / total) * 100).toFixed(2), 'percentage');
  return ((sum / total) * 100).toFixed(1);
}

const styles = StyleSheet.create({
  button: {padding: 5},
  buttonText: {
    fontFamily: FONTS.BASE,
    color: COLORS.BLUE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '600',
  },
});
