import PropTypes from 'prop-types';
import {useReducer} from 'react';
import {PhotosContext} from '../contexts';

// Initial state
const initialState = {
  exterior: {
    left: '',
    right: '',
    front: '',
    rear: '',
    leftFront: '',
    rightFront: '',
    leftFender: '',
    rightFender: '',
    leftQP: '',
    rightQP: '',
    leftRear: '',
    rightRear: '',
  },
  interior: [
    // { label: 'seat', image: '' },
  ],
  damaged: [
    // { label: 'door', image: '' },
  ],
};

function carPhotosReducer(state, action) {}

export default function PhotosScreenContext({children}) {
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
