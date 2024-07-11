import {AppTitle, ItemSeparator, LoadingSpinner} from '@common/components';
import {COLORS, MID_SPACING} from '@constants';
import {useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import ROSearchHeader from './components/ROSearchHeader';
import ROSearchResults from './components/ROSearchResults';
import {useGetQuery} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {API_ENDPOINTS} from '@services/apiEndPoints';

export default function ROSearch() {
  const [value, setValue] = useState('');
  const {isLoading, isError, data} = useGetQuery(
    QUERY_KEYS.GET_JOB_LIST,
    API_ENDPOINTS.GET_JOB_LIST,
  );
  const [showAlert, setShowAlert] = useState(false);

  const jobList = data?.data?.results || [];

  if (isError) {
    return <ErrorContainer />;
  }

  if (jobList.length === 0 && !isLoading) {
    return <NoDataFound />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <LoadingSpinner isLoading={isLoading} />
      <ROSearchHeader value={value} setValue={setValue} />
      <ROSearchResults data={jobList} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
  searchResultsContainer: {
    paddingHorizontal: MID_SPACING,
  },
});
