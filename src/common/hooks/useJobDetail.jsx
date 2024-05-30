import {JobDetailContext} from '@contexts';
import {useContext} from 'react';

export const useJobData = () => {
  return useContext(JobDetailContext);
};
