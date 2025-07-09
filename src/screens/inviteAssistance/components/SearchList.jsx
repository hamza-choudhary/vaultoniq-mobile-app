import {ErrorMessage, SearchBar} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MESSAGES} from '@constants';
import PropTypes from 'prop-types';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SearchItem} from './SearchItem';

export function SearchList({
  handleChange,
  value = '',
  dataList = [],
  isLoading = false,
  isError = false,
  refetch,
}) {
  if (isError) {
    return <ErrorMessage message={MESSAGES.ERRORS.API} />;
  }

  return (
    <View style={[styles.container, value.length > 0 && styles.flex1]}>
      <SearchBar
        value={value}
        onChangeText={handleChange}
        placeholder="search technician"
        containerStyle={styles.searchBar}
      />
      {dataList.length > 0 && (
        <View style={styles.info}>
          <Text style={styles.h2}>Recent search</Text>
          <TouchableOpacity
            style={styles.buttonContent}
            onPress={() => handleChange('')}>
            <Text style={styles.buttonText}>Clear all</Text>
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        data={dataList}
        keyExtractor={item => item.id}
        renderItem={({item}) => <SearchItem item={item} refetch={refetch} />}
        ListHeaderComponent={
          isLoading && <ActivityIndicator size="small" color={COLORS.WHITE} />
        }
        ListEmptyComponent={value.length > 0 && !isLoading && <NoDataFound />}
      />
    </View>
  );
}

function NoDataFound() {
  return (
    <Text style={[styles.text, styles.textSecondary]}>
      No data found, try search with username or email.
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {gap: 10, marginTop: 10, padding: 10,},
  searchBar: {padding: 0},
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE_MD,
  },
  textSecondary: {color: COLORS.GREY},
  buttonText: {
    fontFamily: FONTS.BASE,
    fontWeight: '400',
    color: COLORS.WHITE,
  },
  buttonContent: {paddingVertical: 6, paddingHorizontal: 10, width: 90},
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  h2: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '600',
  },
  flex1: {flex: 1},
});

SearchList.propTypes = {
  handleChange: PropTypes.func,
  value: PropTypes.string,
  dataList: PropTypes.array,
  isLoading: PropTypes.bool,
  isError: PropTypes.bool,
  refetch: PropTypes.func,
};
