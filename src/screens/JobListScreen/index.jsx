import axios from 'axios';
import {useEffect, useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text} from 'react-native';
import {getJobListRequest} from '../../api';
import ErrorMessage from '../../components/ErrorMessage';
import JobListItem from '../../components/jobList/JobListItem';
import LoadingSpinner from '../../components/LoadingSpinner';
import NavigationButtons from '../../components/NavigationButtons';
import {JOB_LIST_DUMMY_DATA} from '../../constants/dummy-data';
import {COLORS, FONT_SIZE, FONTS} from '../../utils/ui-constants';

export default function JobListScreen() {
  const [jobList, setJobList] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const source = axios.CancelToken.source();

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await getJobListRequest(source.token);
        setJobList(response.data?.results);
        setError(null);
      } catch (catchError) {
        setError(catchError.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      source.cancel('JobList unmounted');
    };
  }, []);

  console.log(jobList);

  return (
    <SafeAreaView style={styles.container}>
      <LoadingSpinner isLoading={isLoading} />
      <ErrorMessage message={error} />
      {!error && (
        <>
          <Text style={styles.h1}>Vehicle</Text>
          <FlatList
            data={jobList}
            keyExtractor={item => item.id}
            renderItem={({item}) => <JobListItem item={item} />}
          />
          {/* FIXME: ask if there is need for next and back buttons */}
          {/* <View style={styles.button}>
        <NavigationButtons />
      </View> */}
        </>
      )}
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
  button: {
    paddingHorizontal: 70,
    marginTop: 5,
  },
});
