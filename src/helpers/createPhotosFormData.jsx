import {Platform} from 'react-native';

export function createPhotosFormData(photos) {
  const formData = new FormData();

  for (const category of Object.keys(photos)) {
    if (typeof photos[category] !== 'object') {
      continue;
    }
    const photosList = photos[category];
    if (category === 'exterior') {
      for (const key in photosList) {
        if (photosList[key]) {
          if (photosList[key]?.id) {
            continue;
          }
          const photoUri = photosList[key].url;
          const uri =
            Platform.OS === 'android'
              ? photoUri
              : photoUri.replace('file://', '');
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
      const uri =
        Platform.OS === 'android' ? photoUri : photoUri.replace('file://', '');
      formData.append('photos', {
        uri: uri,
        type: 'image/jpeg', // Adjust this type if necessary
        name: `${photoObj.label}.jpg`,
      });
      formData.append('labels', category);
      formData.append('part_labels', photoObj.label);
    }
  }

  return formData;
}
