import {
  COLORS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  QUALITY_CONTROL_DROPDOWN,
} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, usePutMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {Dropdown, LoadingSpinner} from 'common/components';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';

export default function QCItem({item, taskId, qcId, index}) {
  const {id, status, content} = item;
  const [dropdownValue, setDropdownValue] = useState(status);
  const [dropdownKey, setDropdownKey] = useState(0);
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_QUALITY_CHECKLIST(taskId, qcId),
    successHandler,
    errorHandler,
  );

  const queryClient = useQueryClient();

  function changeHandler({value}) {
    if (!isPending && value !== status) {
      mutate({payload: {status: value, item_id: id}, successValues: {value}});
    }
  }

  function successHandler(_data, variables) {
    const {successValues} = variables;
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_QUALITY_CHECKLIST(taskId),
      exact: true,
    });
    setDropdownValue(successValues.value);
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_QC_UPDATED});
  }

  function errorHandler() {
    //this is to ensure that dropdown rerenders because dropdown use memoization and if value does not change it will not rerender by changing key we can make it rerender
    setDropdownKey(prev => prev + 1);
    setDropdownValue(status);
    Toast.show({type: 'error', text2: MESSAGES.ERRORS.API});
  }

  return (
    <>
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <Text style={styles.text}>{index + 1}</Text>
          <Text style={styles.text}>{content}</Text>
        </View>
        <View style={styles.dropdownContainer}>
          <Dropdown
            key={dropdownKey}
            data={QUALITY_CONTROL_DROPDOWN}
            placeholder="Select"
            value={dropdownValue}
            changeHandler={changeHandler}
            disable={isPending}
          />
        </View>
        <LoadingSpinner isLoading={isPending} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {flexDirection: 'row', justifyContent: 'space-between', gap: 8},
  contentContainer: {
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    flex: 1,
    flexWrap: 'wrap',
    gap: 8,
  },
  text: {
    color: COLORS.WHITE,
    fontFamily: FONTS.FONT_400,
    fontSize: FONT_SIZE.BASE,
  },
  dropdownContainer: {width: wp(36), height: hp(4)},
});

QCItem.propTypes = {
  item: PropTypes.object,
  taskId: PropTypes.number,
  qcId: PropTypes.number,
  index: PropTypes.number,
};
