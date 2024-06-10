import {ADD_EXTERIOR_IMG, DELETE_EXTERIOR_IMG} from '@actionTypes';
import {ErrorMessage, ImageUploadSheet} from '@common/components';
import {useJobData, usePhotos} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  PHOTOS_EXTERIOR,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useDeleteMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import React, {useRef, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import {launchCamera} from 'react-native-image-picker';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {OptionContainer} from './OptionContainer';
import {PhotosScreenImageContainer} from './PhotosScreenImageContainer';

export function ExteriorSection() {
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [error, setError] = useState(null);
  const refRBSheet = useRef();
  const {data: job} = useJobData();
  const {dispatch, photos} = usePhotos();
  const {isPending, mutateAsync} = useDeleteMutation();
  const queryClient = useQueryClient();
  const [currentLabel, setCurrentLabel] = useState(null);

  const pictures = photos?.exterior;

  function onPressHandler(label) {
    setCurrentLabel(label);
    if (!isSelectMode) {
      refRBSheet.current.open();
      return;
    }

    setSelectedLabels(prevLabels => {
      if (prevLabels.includes(label) && pictures[label]) {
        return prevLabels.filter(item => item !== label);
      } else if (!prevLabels.includes(label) && pictures[label]) {
        return [...prevLabels, label];
      }

      return prevLabels;
    });
  }

  function selectModeHandler() {
    setIsSelectMode(prev => !prev);
    setSelectedLabels([]);
  }

  function onDeleteSuccess() {
    dispatch({
      type: DELETE_EXTERIOR_IMG,
      payload: {labels: selectedLabels},
    });
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
    setIsSelectMode(false);
    setSelectedLabels([]);
    //FIXME:Handle toastify here
  }

  async function deleteHandler() {
    const deletePromises = selectedLabels.map(lbl => {
      const imgId = pictures[lbl]?.id;
      if (imgId) {
        return mutateAsync({
          deleteUrl: API_ENDPOINTS.DELETE_PHOTO({taskId: job.task_id, imgId}),
        });
      }
    });

    setError(null);
    try {
      await Promise.all(deletePromises);
      onDeleteSuccess();
    } catch (err) {
      setError(MESSAGES.ERRORS.API);
    }
  }

  //this should be a helper function
  async function cameraPressHandler() {
    try {
      const response = await launchCamera({
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
      });
      if (response.errorCode) {
        throw new Error(`ImagePicker Error: ${response.errorMessage}`);
      }
      const payload = {
        label: currentLabel,
        url: response.assets[0].uri,
      };

      dispatch({type: ADD_EXTERIOR_IMG, payload});
    } catch (err) {
      setError('Failed to launch camera');
    } finally {
      refRBSheet.current.close();
    }
  }

  async function galleryPressHandler() {
    try {
      const galleryImg = await ImageCropPicker.openPicker({
        multiple: false,
      });

      const payload = {
        label: currentLabel,
        url: galleryImg.path,
      };

      dispatch({type: ADD_EXTERIOR_IMG, payload});
    } catch (err) {
      setError('Failed to pick images from gallery');
    } finally {
      refRBSheet.current.close();
    }
  }

  return (
    <View style={styles.exteriorContainer}>
      <View>
        <View style={styles.headingSection}>
          <Text style={styles.sectionTitle}>Exterior</Text>
          <OptionContainer
            isPending={isPending}
            isItemsSelected={selectedLabels.length > 0}
            isSelectMode={isSelectMode}
            deleteHandler={deleteHandler}
            modeSelectHandler={selectModeHandler}
          />
        </View>
        <ErrorMessage message={error} />
      </View>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFront}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftFront)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFront)}
            image={pictures?.leftFront}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftFender}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftFender)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftFender)}
            image={pictures?.leftFender}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.left}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.left)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.left)}
            image={pictures?.left}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftQP}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftQP)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftQP)}
            image={pictures?.leftQP}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.leftRear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.leftRear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.leftRear)}
            image={pictures?.leftRear}
          />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.front}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.front)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.front)}
            image={pictures?.front}
          />
          <Image
            style={styles.carImg}
            source={require('@assets/images/car-icon-image.png')}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rear)}
            image={pictures?.rear}
          />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFront}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightFront)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFront)}
            image={pictures?.rightFront}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightFender}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightFender)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightFender)}
            image={pictures?.rightFender}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.right}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.right)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.right)}
            image={pictures?.right}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightQP}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightQP)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightQP)}
            image={pictures?.rightQP}
          />
          <PhotosScreenImageContainer
            label={PHOTOS_EXTERIOR.rightRear}
            isSelected={selectedLabels.includes(PHOTOS_EXTERIOR.rightRear)}
            onPressHandler={() => onPressHandler(PHOTOS_EXTERIOR.rightRear)}
            image={pictures?.rightRear}
          />
        </View>
      </View>
      <ImageUploadSheet
        refRBSheet={refRBSheet}
        cameraOnPress={cameraPressHandler}
        galleryOnPress={galleryPressHandler}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  exteriorContainer: {
    flex: 1,
    width: '100%',
    height: hp('75%'),
    padding: hp('2.25%'),
    borderWidth: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderRadius: DEFAULT_BORDER_RADIUS,
    backgroundColor: COLORS.BG_DARK,
  },
  headingSection: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2.25%'),
    flex: 1,
  },
  col1: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
  },
  col2: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
  },
  col3: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
  },
  carImg: {
    width: '100%',
    height: hp('37.55%'),
    objectFit: 'contain',
  },
  sectionTitle: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
});
