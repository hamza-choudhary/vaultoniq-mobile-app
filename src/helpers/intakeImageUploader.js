import {CAMERA} from '@constants/general';
import {saveImage} from './mediaSavers';

export const uploadIntakeImage = (label, refRBSheet, mutate, setData) => {
  saveImage(CAMERA, label, ({payload}) => {
    const photoUri = payload.url;

    const uri =
      Platform.OS === 'android' ? photoUri : photoUri.replace('file://', '');
    const formData = new FormData();

    formData.append('photos', {
      uri: uri,
      type: 'image/jpeg',
      name: `${payload.label}.jpg`,
    });
    formData.append('labels', payload.label);
    formData.append('part_labels', payload.label);

    mutate({
      payload: formData,
    });

    setData(prevData => ({
      ...prevData,
      imageUrl: photoUri,
    }));

    refRBSheet.current.close();
  });
};
