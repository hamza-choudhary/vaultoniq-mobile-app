import {PhotosContext} from '@contexts';
import {useContext} from 'react';

export function usePhotos() {
  return useContext(PhotosContext);
}
