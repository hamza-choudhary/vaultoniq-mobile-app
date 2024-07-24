import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {ErrorContainer, SearchWrapper} from 'common/components';
import debounce from 'lodash.debounce';
import {useState} from 'react';
import {ActivityIndicator, FlatList} from 'react-native';
import {LocationItem} from './components/LocationItem';

const CAR_DATA = [
  {
    id: 1,
    ro_number: 88888,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 2,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 3,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 4,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
  {
    id: 5,
    ro_number: 18398,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 6,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 7,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 8,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
];

const LOCATION_SOURCE = 1;

export default function Location() {
  const [searchQuery, setSearchQuery] = useState('');
  const {data, isLoading, error, refetch, isError} = useGetQuery(
    QUERY_KEYS.GET_SEARCH({query: searchQuery, source: LOCATION_SOURCE}),
    API_ENDPOINTS.GET_SEARCH,
    {source: LOCATION_SOURCE, q: searchQuery},
  );

  function handleSearch(text) {
    setSearchQuery(text);
    debouncedSearch();
  }

  function debouncedSearch() {
    debounce(() => {
      refetch();
    }, 300);
  }

  if (isError) {
    return <ErrorContainer />;
  }

  const searchData = data?.data?.results || [];
  const resultCount = data?.data?.count || 0;

  console.log(JSON.stringify(data, null, 2));
  console.log(JSON.stringify(error, null, 2), 'hello');

  return (
    <SearchWrapper
      onChangeText={handleSearch}
      value={searchQuery}
      resultCount={resultCount}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={searchData}
        keyExtractor={item => item.job_id}
        renderItem={({item}) => <LocationItem item={item} />}
        ListFooterComponent={
          isLoading && <ActivityIndicator size="large" color={COLORS.WHITE} />
        }
      />
    </SearchWrapper>
  );
}
