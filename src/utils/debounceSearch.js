import debounce from 'lodash.debounce';

export const debouncedSearch = debounce((value, refetch) => {
  if (value.length >= 3) {
    refetch();
  }
}, 500);
