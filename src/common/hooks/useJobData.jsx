import {JobDetailContext} from '@contexts';
import {useContext} from 'react';

export function useJobData() {
  return useContext(JobDetailContext);
}
