import {
  AppTitle,
  ErrorContainer,
  ItemSeparator,
  LoadingSpinner,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONTS, MESSAGES, MID_SPACING, XSM_SPACING} from '@constants';
import {
  API_ENDPOINTS,
  BACKEND_SERVER,
  QUERY_KEYS,
  useGetQuery,
  usePostMutation,
} from '@services';
import {FlatList, SafeAreaView, StyleSheet, Text} from 'react-native';
import QCItem from './components/QCItem';
import {genericErrorHandler} from '@utils';
import {Button} from 'common/components';
import Toast from 'react-native-toast-message';

export default function QualityControl() {
  const {data, isLoading: jobIsLoading, isError: jobHasError} = useJobData();
  const taskId = data?.task_id;

  const {
    data: qcRawData,
    isLoading: qcIsLoading,
    isRefetching,
    refetch,
  } = useGetQuery(
    QUERY_KEYS.GET_QUALITY_CHECKLIST(taskId),
    API_ENDPOINTS.GET_QUALITY_CHECKLIST(taskId),
    {},
    {enabled: !!taskId},
  );

  const {isPending, mutate} = usePostMutation(
    API_ENDPOINTS.POST_QC_PDF_REPORT(taskId),
    handlePostSuccess,
    genericErrorHandler,
    {},
    BACKEND_SERVER.API_CRM,
  );

  if (jobHasError) {
    return <ErrorContainer />;
  }

  const qcData = qcRawData?.data || {};
  const qcList = qcData?.items || [];

  function onRefresh() {
    refetch();
  }

  function handleSubmit() {
    if (!qcList?.length || isPending) {
      return;
    }
    mutate({});
    //FIXME: remove the comments
    // try {
    // const response = await axios.get(
    //   'https://vaultoniq.tunn.dev/api/v1/tasks/161/generate_pdf',
    //   {},
    //   {
    //     headers: {
    //       Authorization: 'Bearer 142bfae4ed661096148af6455d79a861',
    //       'Content-Type': 'application/json',
    //     },
    //   },
    // );
    // console.log('data', response.status, response.data);
    // } catch (error) {
    //   console.log(error);
    // }
  }

  function handlePostSuccess() {
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_POST_QC_PDF_REPORT});
  }

  return (
    <SafeAreaView style={styles.container}>
      <AppTitle title={'QC Checklist'} />
      <ItemSeparator />
      <FlatList
        data={qcList}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => (
          <QCItem item={item} taskId={taskId} qcId={qcData.id} index={index} />
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<NoDataFound />}
      />
      <LoadingSpinner isLoading={jobIsLoading || qcIsLoading} />
      {qcList?.length > 0 && (
        <Button
          isLoading={isPending}
          gradientColor={COLORS.BLUE_GRADIENT}
          onPress={handleSubmit}>
          <Text style={styles.buttonText}>Generate PDF</Text>
        </Button>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: XSM_SPACING,
    paddingVertical: MID_SPACING,
  },
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '600', color: COLORS.WHITE},
});
