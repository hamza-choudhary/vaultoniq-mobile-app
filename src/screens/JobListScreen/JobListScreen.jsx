import axios from 'axios';
import {useEffect, useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {getJobListRequest} from '../../api';
import ErrorMessage from '../../components/ErrorMessage';
import JobListItem from '../../components/jobList/JobListItem';
import LoadingSpinner from '../../components/LoadingSpinner';
import {JOB_LIST_DUMMY_DATA} from '../../constants/dummy-data';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';
import {JOB_LIST_DUMMY_DATA} from '../../constants/dummy-data';

<<<<<<< HEAD
export default function JobListScreen({navigation}) {
  const [jobList, setJobList] = useState([]);
  // const [jobList, setJobList] = useState(JOB_LIST_DUMMY_DATA);
=======
export default function JobListScreen() {
  const [jobList, setJobList] = useState(JOB_LIST_DUMMY_DATA);
>>>>>>> development
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // useEffect(() => {
  //   const source = axios.CancelToken.source();

  //   (async () => {
  //     setIsLoading(true);
  //     try {
  //       const response = await getJobListRequest(source.token);
  //       setJobList(response.data?.results);
  //       setError(null);
  //       setIsLoading(response.data?.results?.length === 0);
  //     } catch (catchError) {
  //       setError(catchError.message);
  //       setIsLoading(false);
  //     }
  //   })();

  //   return () => {
  //     source.cancel('JobList unmounted');
  //   };
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ErrorMessage message={error} />
      {!error && (
        <View style={styles.jobs}>
          <Text style={styles.h1}>Vehicle</Text>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={jobList}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <JobListItem item={item} navigation={navigation} />
            )}
          />
        </View>
      )}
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
