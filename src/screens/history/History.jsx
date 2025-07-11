import {
  ErrorContainer,
  NoDataFound,
  RefreshController,
  SearchWrapper,
} from '@common/components';
import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {debouncedSearch} from '@utils';
import {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList} from 'react-native';
import {HistoryItem} from './components/HistoryItem';

export default function History() {
  const [searchQuery, setSearchQuery] = useState('');
  const {data, isLoading, refetch, isError, isRefetching} = useGetQuery(
    QUERY_KEYS.GET_SEARCH({
      query: searchQuery.trim().toLowerCase().slice(0, 60),
    }),
    API_ENDPOINTS.GET_SEARCH,
    {q: searchQuery.trim().toLowerCase().slice(0, 60)},
    {enabled: false},
  );

  const handleChange = text => {
    setSearchQuery(text);
    debouncedSearch(text, refetch);
  };

  const searchData = data?.data?.results || [];
  const resultCount = data?.data?.count || 0;

  function onRefresh() {
    refetch();
  }

  //? for initial fetch
  useEffect(() => {
    refetch();
  }, [refetch]);

  if (isError) {
    return <ErrorContainer />;
  }

  return (
    <SearchWrapper
      onChangeText={handleChange}
      value={searchQuery}
      resultCount={resultCount}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={searchData}
        keyExtractor={item => item.job_id}
        renderItem={({item}) => <HistoryItem item={item} query={searchQuery} />}
        ListHeaderComponent={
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
