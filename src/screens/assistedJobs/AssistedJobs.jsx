import {LoadingSpinner, RefreshController} from '@common/components';
import {ASSIST_STATUS, COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {useEffect, useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import {ActiveTasks} from './components/ActiveTasks';
import {Requests} from './components/Requests';

//FIXME: requestType should become request_type
const REQ_PARAMS = {requestType: 'received', status: ASSIST_STATUS.PENDING};
const MISC_PARAMS = {work_type: 'assisted'};

export default function AssistedJobs() {
  //? dropdown value should be from the ASSISTED_JOB_REQUESTS_DROPDOWN from @constants
  const [dropDownValue, setDropDownValue] = useState(ASSIST_STATUS.PENDING);
  const [reqApiParams, setReqApiParams] = useState(REQ_PARAMS);
  const [noOfPendingRequests, setNoOfPendingRequests] = useState(0);
  const {
    data: reqRawData,
    isError: reqHasError,
    isRefetching: reqIsRefetching,
    isLoading: reqIsLoading,
    refetch: refetchRequests,
  } = useGetQuery(
    QUERY_KEYS.GET_ASSIST_REQUESTS(reqApiParams),
    API_ENDPOINTS.GET_ASSIST_REQUESTS,
    reqApiParams,
  );
  const {
    isError: miscHasError,
    isLoading: miscIsLoading,
    data: miscRawData,
    isRefetching: miscIsRefetching,
    refetch: refetchMiscellaneous,
  } = useGetQuery(
    QUERY_KEYS.GET_MISCELLANEOUS(MISC_PARAMS),
    API_ENDPOINTS.GET_MISCELLANEOUS,
    MISC_PARAMS,
  );
  const requestsData = reqRawData?.data || [];
  const miscData = miscRawData?.data || [];

  function changeHandler({value}) {
    setDropDownValue(value);
    setReqApiParams(prev => ({...prev, status: value}));
  }

  function onRefresh() {
    refetchRequests();
    refetchMiscellaneous();
  }

  useEffect(() => {
    if (reqApiParams.status === ASSIST_STATUS.PENDING) {
      setNoOfPendingRequests(requestsData.length);
    }
  }, [requestsData.length, reqApiParams.status]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshController
            refreshing={reqIsRefetching || miscIsRefetching}
            onRefresh={onRefresh}
          />
        }>
        <Requests
          data={requestsData}
          changeHandler={changeHandler}
          value={dropDownValue}
          isError={reqHasError}
          noOfRequests={noOfPendingRequests}
          refetch={onRefresh}
        />
        <ActiveTasks
          data={miscData}
          isError={miscHasError}
          refetch={onRefresh}
        />
      </ScrollView>
      <LoadingSpinner isLoading={reqIsLoading || miscIsLoading} />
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
  scrollView: {gap: 10},
  jobs: {marginBottom: 30, flex: 1},
  button: {paddingHorizontal: 70, marginTop: 5},
  spinnerContainer: {marginTop: 10},
});
