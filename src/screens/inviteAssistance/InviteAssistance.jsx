import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {debouncedSearch} from '@utils';
import {useJobData} from 'common/hooks';
import {useState} from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import {AssistersList} from './components/AssistersList';
import {SearchList} from './components/SearchList';

export default function InviteAssistance() {
  const [searchQuery, setSearchQuery] = useState('');
  const {data: job} = useJobData();
  const {
    isLoading,
    refetch,
    data: rawData,
    isError,
    isRefetching,
  } = useGetQuery(
    QUERY_KEYS.GET_TECHNICIANS({query: searchQuery, taskId: job?.task_id}),
    API_ENDPOINTS.GET_TECHNICIANS,
    {q: searchQuery.toLowerCase(), task: job?.task_id},
    {enabled: false},
  );

  const handleChange = text => {
    setSearchQuery(text);
    debouncedSearch(text, refetch);
  };

  const data = rawData?.data || [];

  return (
    <SafeAreaView style={styles.container}>
      <SearchList
        value={searchQuery}
        handleChange={handleChange}
        dataList={data}
        isLoading={isLoading || isRefetching}
        isError={isError}
        refetch={refetch}
      />
      {searchQuery.length === 0 && <AssistersList />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: 10,
    gap: 10,
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
});
