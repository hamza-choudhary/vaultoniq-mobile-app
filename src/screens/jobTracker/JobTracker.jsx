import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {ErrorContainer, SearchWrapper} from 'common/components';
import debounce from 'lodash.debounce';
import {useState} from 'react';
import {ActivityIndicator, FlatList} from 'react-native';
import {JobTrackerItem} from './components/JobTrackerItem';

export default function JobTracker() {
  const [searchQuery, setSearchQuery] = useState('');
  const {data, isLoading, refetch, isError} = useGetQuery(
    QUERY_KEYS.GET_SEARCH({query: searchQuery.toLowerCase()}),
    API_ENDPOINTS.GET_SEARCH,
    {q: searchQuery.toLowerCase()},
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
          <JobTrackerItem item={item} query={searchQuery} />
        )}
        ListFooterComponent={
          isLoading && <ActivityIndicator size="large" color={COLORS.WHITE} />
        }
      />
    </SearchWrapper>
  );
}
