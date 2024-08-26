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

const PARAMS = {work_type: 'self'};

export function TasksList({showList = true, setShowList}) {
  const {isLoading, isError, data, isRefetching, refetch} = useGetQuery(
    QUERY_KEYS.GET_MISCELLANEOUS(PARAMS),
    API_ENDPOINTS.GET_MISCELLANEOUS,
    PARAMS,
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
        style
        data={workList}
        keyExtractor={item => item.id}
        renderItem={({item}) => <TaskItem item={item} />}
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
};
