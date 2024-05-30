import {ErrorMessage, LoadingSpinner, NoDataFound} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {MESSAGES} from '@constants/messages';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {useGetQuery} from '@services/networkRequestService';
import {QUERY_KEYS} from '@services/queryKeys';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import JobListItem from './components/JobListItem';

export default function JobList() {
  const {isLoading, isError, data} = useGetQuery(
    QUERY_KEYS.GET_JOB_LIST,
    API_ENDPOINTS.GET_JOB_LIST,
  );

  const jobList = data?.data?.results || [];

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.jobs}>
          <ErrorMessage message={MESSAGES.ERRORS.API} />
        </View>
      </SafeAreaView>
    );
  }

  if (jobList.length === 0 && !isLoading) {
    return <NoDataFound />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.jobs}>
        <Text style={styles.h1}>Vehicle</Text>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={jobList}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => <JobListItem item={item} />}
        />
      </View>
      <LoadingSpinner style={styles.spinnerContainer} isLoading={isLoading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
  },
  jobs: {
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 70,
    marginTop: 5,
  },
  spinnerContainer: {
    marginTop: 10,
  },
});
