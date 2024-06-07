import {
  ADD_DAMAGED_IMG,
  ADD_EXTERIOR_IMG,
  ADD_INTERIOR_IMG,
  DELETE_DAMAGED_IMG,
  DELETE_INTERIOR_IMG,
  INITIALIZE_PHOTOS,
} from '@actionTypes';
import {DELETE_EXTERIOR_IMG} from '@actionTypes/photosActions';
import {useJobData} from '@common/hooks';
import {PHOTOS_EXTERIOR} from '@constants';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {useDeleteMutation} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {useQueryClient} from '@tanstack/react-query';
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
  deleteImgHandler: () => {},
};

function carPhotosReducer(state, action) {
  const {deleteImgHandler} = state;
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
      if (state.exterior[action.payload.label]) {
        action.deleteImgHandler(state.exterior[action.payload.label].id);
      }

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
    case DELETE_EXTERIOR_IMG:
      //Check if image?.id exist
      if (action.payload?.id) {
        action.deleteImgHandler(action.payload.id);
      }
      return {
        ...state,
        exterior: {
          ...state.exterior,
          [action.payload.label]: null,
        },
      };
    case DELETE_INTERIOR_IMG:
      for (const idx of action.payload.indices) {
        if (state.interior[idx]?.id) {
          action.deleteImgHandler(state.interior[idx]?.id);
        }
      }
      return {
        ...state,
        interior: state.interior.filter(
          (_item, index) => !action.payload.indices.includes(index),
        ),
      };
    case DELETE_DAMAGED_IMG:
      for (const idx of action.payload.indices) {
        if (state.damaged[idx]?.id) {
          action.deleteImgHandler(state.damaged[idx]?.id);
        }
      }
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
  const {
    isPending: deleteIsPending,
    isError: deleteHasError,
    mutate,
    error,
  } = useDeleteMutation(onSuccess, onError);
  const [photos, dispatch] = useReducer(carPhotosReducer, {
    ...initialState,
    deleteImgHandler,
  });
  const {isLoading, data: job} = useJobData();
  const queryClient = useQueryClient();


  function onSuccess() {
    console.log('img deleted successfully');
    //we have to refetch the job-detail
    queryClient.invalidateQueries(QUERY_KEYS.GET_JOB_DETAIL(job.job_id));
  }

  function onError(err) {
    console.log(JSON.stringify(err, null, 2), 'in context error');
  }

  console.log(error, 'global error is');

  function deleteImgHandler(id) {
    mutate({
      deleteUrl: API_ENDPOINTS.DELETE_PHOTO({taskId: job.task_id, imgId: id}),
    });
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
    <PhotosContext.Provider
      value={{photos, dispatch, deleteImgHandler, isLoading}}>
      {children}
    </PhotosContext.Provider>
  );
}

PhotosScreenContext.propTypes = {
  children: PropTypes.object,
};
