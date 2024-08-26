import {
  ErrorContainer,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';

export default function AssistedJobs() {
  // const {isLoading, isError, data, isRefetching, refetch} = useGetQuery(
  //   QUERY_KEYS.GET_CLOCKED_JOB_LIST,
  //   API_ENDPOINTS.GET_CLOCKED_JOB_LIST,
  // );

  // const jobList = data?.data?.results || [];

  // if (isError) {
  //   return <ErrorContainer />;
  // }

  // function onRefresh() {
  //   refetch();
  // }

  return (
    <SafeAreaView style={styles.container}>
      <Text>hello from assistance</Text>
      {/* <View style={styles.jobs}>
        <Text style={styles.h1}>Vehicle</Text>
        <FlatList
          showsVerticalScrollIndicator={false}
          style
          data={jobList}
          keyExtractor={item => item.job_id}
          renderItem={({item}) => <JobListItem item={item} />}
          refreshControl={
            <RefreshController
              refreshing={isRefetching}
              onRefresh={onRefresh}
            />
          }
          ListEmptyComponent={<NoDataFound />}
        />
      </View>
      <AddButton />
      <LoadingSpinner style={styles.spinnerContainer} isLoading={isLoading} /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  h1: {color: COLORS.WHITE, fontFamily: FONTS.BOLD, fontSize: FONT_SIZE.LARGE},
  container: {
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
    display: 'flex',
    flex: 1,
    paddingVertical: 10,
  },
  jobs: {marginBottom: 30, flex: 1},
  button: {paddingHorizontal: 70, marginTop: 5},
  spinnerContainer: {marginTop: 10},
});
