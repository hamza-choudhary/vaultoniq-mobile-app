import {
  ErrorContainer,
  NoDataFound,
  RefreshController,
  SearchWrapper,
} from '@common/components';
import {COLORS, LOCATION_SOURCE} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import debounce from 'lodash.debounce';
import {useState} from 'react';
import {ActivityIndicator, FlatList} from 'react-native';
import {LocationItem} from './components/LocationItem';

export default function Location() {
  const [searchQuery, setSearchQuery] = useState('');
  const {data, isLoading, refetch, isError, isRefetching} = useGetQuery(
    QUERY_KEYS.GET_SEARCH({
      query: searchQuery.toLowerCase(),
      source: LOCATION_SOURCE,
    }),
    API_ENDPOINTS.GET_SEARCH,
    {source: LOCATION_SOURCE, q: searchQuery.toLowerCase()},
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

  function onRefresh() {
    refetch();
  }

  return (
    <SearchWrapper
      onChangeText={handleSearch}
      value={searchQuery}
      resultCount={resultCount}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={searchData}
        keyExtractor={item => item.job_id}
        renderItem={({item}) => (
          <LocationItem item={item} query={searchQuery} />
        )}
        ListFooterComponent={
          isLoading && <ActivityIndicator size="large" color={COLORS.WHITE} />
        }
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<NoDataFound />}
      />
    </SearchWrapper>
  );
}
