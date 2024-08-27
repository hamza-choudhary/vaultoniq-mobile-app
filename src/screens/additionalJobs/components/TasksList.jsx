import {
  ErrorContainer,
  FloatingAddButton,
  NoDataFound,
  RefreshController,
} from '@common/components';
import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import PropTypes from 'prop-types';
import {ActivityIndicator, FlatList, StyleSheet, View} from 'react-native';
import {TaskItem} from './TaskItem';

export function TasksList({showList = true, setShowList, apiParams}) {
  const {isLoading, isError, data, isRefetching, refetch} = useGetQuery(
    QUERY_KEYS.GET_MISCELLANEOUS(apiParams),
    API_ENDPOINTS.GET_MISCELLANEOUS,
    apiParams,
  );

  const workList = data?.data || [];

  if (isError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  return (
    <View style={[styles.container, !showList && styles.displayNone]}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={workList}
        keyExtractor={item => item.id}
        renderItem={({item}) => <TaskItem item={item} apiParams={apiParams} />}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<NoDataFound />}
        ListFooterComponent={
          isLoading && <ActivityIndicator size="large" color={COLORS.WHITE} />
        }
      />
      <FloatingAddButton onPress={() => setShowList(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  displayNone: {display: 'none'},
});

TasksList.propTypes = {
  showList: PropTypes.bool,
  setShowList: PropTypes.func,
  apiParams: PropTypes.object,
};
