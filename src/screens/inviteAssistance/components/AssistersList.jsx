import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {ErrorMessage, RefreshController} from 'common/components';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {SearchItem} from './SearchItem';

export function AssistersList() {
  const {data: job, isLoading: jobIsLoading} = useJobData();
  const taskId = job?.task_id;

  const PARAMS = {task_id: taskId};

  const {
    isLoading,
    isRefetching,
    isError,
    refetch,
    data: rawData,
  } = useGetQuery(
    QUERY_KEYS.GET_ASSIST_REQUESTS(PARAMS),
    API_ENDPOINTS.GET_ASSIST_REQUESTS,
    PARAMS,
    {enabled: !!taskId},
  );

  function onRefresh() {
    refetch();
  }

  const loading = isLoading || isRefetching || jobIsLoading;
  const data = rawData?.data;

  if (isError) {
    return <ErrorMessage message={MESSAGES.ERRORS.API} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Assisters List</Text>
      <FlatList
        data={data}
        renderItem={({item}) => <SearchItem item={item} disabled={true} />}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading && <NoDataFound />}
        ListHeaderComponent={
          (isLoading || jobIsLoading) && (
            <ActivityIndicator size="large" color={COLORS.WHITE} />
          )
        }
        contentContainerStyle={styles.flex1}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

function NoDataFound() {
  return (
    <View style={styles.noDataContainer}>
      <Icon name="person-add-outline" color={COLORS.LIGHT_GREY} size={70} />
      <Text style={styles.h3}>Need help?</Text>
      <Text style={styles.text}>
        search & invite technicians for assistance.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10},
  noDataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    gap: 5,
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
  },
  h3: {
    color: COLORS.LIGHT_GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '700',
  },
  text: {
    color: COLORS.LIGHT_GREY,
    fontSize: FONT_SIZE.BASE_MD,
    fontFamily: FONTS.BASE,
  },
  flex1: {flex: 1},
});
