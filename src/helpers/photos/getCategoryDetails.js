import {
  ADD_DAMAGED_IMG,
  ADD_INTERIOR_IMG,
  DELETE_DAMAGED_IMG,
  DELETE_INTERIOR_IMG,
} from '@actionTypes';
import {PHOTOS_INTERIOR} from '@constants';

export function getCategoryDetails(category, photos) {
  let pictures = photos.damaged;
  let type = ADD_DAMAGED_IMG;
  let deleteType = DELETE_DAMAGED_IMG;

  if (category === PHOTOS_INTERIOR) {
    pictures = photos.interior;
    type = ADD_INTERIOR_IMG;
    deleteType = DELETE_INTERIOR_IMG;
  }

  return {
    pictures,
    type,
    deleteType,
  };
}
