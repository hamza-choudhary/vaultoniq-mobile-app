import PropTypes from 'prop-types';
import {useReducer} from 'react';
import {PHOTOS_EXTERIOR} from '../../constants/constants';
import {PhotosContext} from '../contexts';
import {
  ADD_DAMAGED_IMG,
  ADD_EXTERIOR_IMG,
  ADD_INTERIOR_IMG,
  DELETE_DAMAGED_IMG,
  DELETE_INTERIOR_IMG,
} from './actionTypesPhotos';

const initialState = {
  exterior: Object.fromEntries(
    Object.values(PHOTOS_EXTERIOR).map(key => [key, null]),
  ),
  interior: [
    // { label: 'seat', image: '' },
  ],
  damaged: [
    // { label: 'door', image: '' },
  ],
};

function carPhotosReducer(state, action) {
  switch (action.type) {
    case ADD_INTERIOR_IMG:
      return {
        ...state,
        interior: [...state.interior, action.payload],
      };
    case ADD_DAMAGED_IMG:
      return {
        ...state,
        damaged: [...state.damaged, action.payload],
      };
    case ADD_EXTERIOR_IMG:
      return {
        ...state,
        exterior: {
          ...state.exterior,
          [action.payload.label]: action.payload.url,
        },
      };
    case DELETE_INTERIOR_IMG:
      return {
        ...state,
        interior: state.interior.filter(
          (_item, index) => !action.payload.indices.includes(index),
        ),
      };
    case DELETE_DAMAGED_IMG:
      return {
        ...state,
        damaged: state.damaged.filter(
          (_item, index) => !action.payload.indices.includes(index),
        ),
      };
    default:
      return state;
  }
}

export function PhotosScreenContext({children}) {
  const [photos, dispatch] = useReducer(carPhotosReducer, initialState);

  return (
    <PhotosContext.Provider value={{photos, dispatch}}>
      {children}
    </PhotosContext.Provider>
  );
}

PhotosScreenContext.propTypes = {
  children: PropTypes.object,
};
