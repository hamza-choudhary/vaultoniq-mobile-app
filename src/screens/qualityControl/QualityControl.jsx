import {
  AppTitle,
  Dropdown,
  ErrorContainer,
  ItemSeparator,
  LoadingSpinner,
  NoDataFound,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING, XSM_SPACING} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import React, {useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
// import QCItem from './components/QCItem';

export default function QualityControl() {
  // const {data, isLoading: jobIsLoading, isError: jobHasError} = useJobData();
  // const taskId = data?.task_id;

  // const {
  //   data: qcRawData,
  //   isError: qcHasError,
  //   isLoading: qcIsLoading,
  // } = useGetQuery(
  //   QUERY_KEYS.GET_QUALITY_CHECKLIST(taskId),
  //   API_ENDPOINTS.GET_QUALITY_CHECKLIST(taskId),
  //   {enabled: !!taskId},
  // );

  // if (jobHasError || qcHasError) {
  //   return <ErrorContainer />;
  // }

  // const qcList = qcRawData?.data?.items || [];

  // if (qcList.length === 0 && !qcIsLoading) {
  //   return <NoDataFound />;
  // }

  // if (jobIsLoading ) {
  //   return <LoadingSpinner isLoading={true} hasBackground />;
  // }

  return (
    <SafeAreaView style={styles.container}>
      <AppTitle title={'QC Chekclist'} />
      <ItemSeparator />
      {/* <FlatList
        data={[]}
        keyExtractor={item => item.id}
        renderItem={({item}) => <QCItem item={item} />}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
      /> */}
      {/* <LoadingSpinner isLoading={jobIsLoading || qcIsLoading} />; */}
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
});
