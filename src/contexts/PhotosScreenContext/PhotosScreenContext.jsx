import {
  ADD_DAMAGED_IMG,
  ADD_EXTERIOR_IMG,
  ADD_INTERIOR_IMG,
  DELETE_DAMAGED_IMG,
  DELETE_INTERIOR_IMG,
  INITIALIZE_PHOTOS,
} from '@actionTypes';
import {useJobData} from '@common/hooks';
import {PHOTOS_EXTERIOR} from '@constants';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {
  useDeleteMutation,
  usePostMutation,
} from '@services/networkRequestService';
import PropTypes from 'prop-types';
import {useEffect, useMemo, useReducer, useState} from 'react';
import {PhotosContext} from '..';

const initialState = {
  exterior: Object.fromEntries(
    Object.values(PHOTOS_EXTERIOR).map(key => [key, null]),
  ),
  interior: [
    // { label: 'seat', url: '' },
  ],
  damaged: [
    // { label: 'door', url: '' },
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
      //TODO: add logic if image already exist and its has the id != null

      if (state.exterior[action.payload.label]) {
        console.log('means id exist');
      }
      console.log('in reducer', action.payload);
      return {
        ...state,
        exterior: {
          ...state.exterior,
          [action.payload.label]: {
            url: action.payload.url,
            id: action.payload?.id,
          },
        },
      };
    case DELETE_INTERIOR_IMG:
      //TODO: check if we have a id in that index then remove from backend as well
      return {
        ...state,
        interior: state.interior.filter(
          (_item, index) => !action.payload.indices.includes(index),
        ),
      };
    case DELETE_DAMAGED_IMG:
      //TODO: check if we have a id in that index then remove from backend as well
      return {
        ...state,
        damaged: state.damaged.filter(
          (_item, index) => !action.payload.indices.includes(index),
        ),
      };
    case INITIALIZE_PHOTOS:
      return {
        ...state,
        exterior: {...state.exterior, ...action?.payload?.exterior},
        interior: action.payload.interior || state.interior,
        damaged: action.payload.damaged || state.damaged,
      };
    default:
      return state;
  }
}

export function PhotosScreenContext({children}) {
  const [photos, dispatch] = useReducer(carPhotosReducer, initialState);
  const {isLoading, data: job} = useJobData();
  const [imgId, setImgId] = useState(null);

  const {
    isPending: deleteIsPending,
    isError: deleteHasError,
    mutate,
  } = useDeleteMutation(
    API_ENDPOINTS.DELETE_PHOTO({taskId: job?.task_id, imgId: imgId}),
    onSuccess,
    onError,
  );

  function onSuccess() {
    console.log('img deleted successfully');
  }

  function onError(err) {
    console.log(JSON.stringify(err, null, 2), 'in context error');
  }

  function deleteImgHandler(id) {
    setImgId(id);
    mutate();
  }

  const filteredPhotos = useMemo(() => {
    if (isLoading || !job?.images) {
      return {};
    }
    const result = {};
    for (const image of job.images) {
      if (image.label === 'exterior') {
        if (!result.exterior) {
          result.exterior = {};
        }
        result.exterior[image.part_label] = {
          id: image.id,
          url: image.url,
        };
      } else {
        if (!result[image.label]) {
          result[image.label] = [];
        }
        result[image.label].push({
          id: image.id,
          url: image.url,
          label: image.part_label,
        });
      }
    }
    return result;
  }, [isLoading, job?.images]);

  useEffect(() => {
    if (Object.keys(filteredPhotos).length > 0) {
      dispatch({type: INITIALIZE_PHOTOS, payload: filteredPhotos});
    }
  }, [filteredPhotos]);

  return (
    <PhotosContext.Provider value={{photos, dispatch, deleteImgHandler}}>
      {children}
    </PhotosContext.Provider>
  );
}

PhotosScreenContext.propTypes = {
  children: PropTypes.object,
};
