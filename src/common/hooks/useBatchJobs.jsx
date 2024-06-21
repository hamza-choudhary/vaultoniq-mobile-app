import {BatchJobContext} from '@contexts';
import {useContext} from 'react';

export function useBatchJobs() {
  return useContext(BatchJobContext);
}
