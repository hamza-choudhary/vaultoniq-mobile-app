import {isIOS} from '@utils';

export function createPhotosFormData(photos) {
  const formData = new FormData();
  const exteriorIds = [];
  for (const category of Object.keys(photos)) {
    if (typeof photos[category] !== 'object') {
      continue;
    }

    const photosList = photos[category];
    if (category === 'exterior') {
      for (const key in photosList) {
        if (photosList[key]) {
          if (!photosList[key].url.startsWith('file')) {
            continue;
          }
          //only push ids which are overWritten
          if (photosList[key].id) {
            exteriorIds.push(photosList[key].id);
          }
          const photoUri = photosList[key].url;
          const uri = !isIOS() ? photoUri : photoUri.replace('file://', '');
          formData.append('photos', {
            uri: uri,
            type: 'image/jpeg',
            name: `${key}.jpg`,
          });
          formData.append('labels', category);
          formData.append('part_labels', key);
        }
      }
      continue;
    }

    for (const photoObj of photosList) {
      if (photoObj?.id) {
        continue;
      }
      const photoUri = photoObj.url;
      const uri = !isIOS() ? photoUri : photoUri.replace('file://', '');
      formData.append('photos', {
        uri: uri,
        type: 'image/jpeg',
        name: `${photoObj.label}.jpg`,
      });
      formData.append('labels', category);
      formData.append('part_labels', photoObj.label);
    }
  }

  return {formData, exteriorIds};
}
