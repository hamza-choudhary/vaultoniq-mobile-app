import throttle from 'lodash.throttle';

export const throttledRefetch = throttle(
  refetch => {
    refetch();
  },
  3000,
  {leading: true, trailing: false},
);
