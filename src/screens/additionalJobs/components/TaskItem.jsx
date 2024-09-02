import {Button, NoDataFound} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {formatDuration, validateWorkSessionInput} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, usePutMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Toast from 'react-native-toast-message';
import {EditDescModal} from './EditDescModal';
import {TimeLine} from './TimeLine';
import {WorkSessionModal} from './WorkSessionModal';

export function TaskItem({item, apiParams}) {
  const [showDetail, setShowDetail] = useState(false);
  const [showDescModal, setShowDescModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({startTime: '', endTime: ''});
  const [formErrors, setFormErrors] = useState({
    startTime: false,
    endTime: false,
  });
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_ADD_MISCELLANEOUS_ENTRY(item?.id),
    handleSuccess,
    genericErrorHandler,
  );
  const queryClient = useQueryClient();

  function handleChange(name, value) {
    setFormData(prev => ({...prev, [name]: value}));
    setFormErrors(prev => ({...prev, [name]: false}));
  }

  function handleSuccess() {
    Toast.show({
      type: 'success',
      text2: MESSAGES.SUCCESS_MISCELLANEOUS_ENTRY_ADDED,
    });
    setFormData({startTime: '', endTime: ''});
    setFormErrors({startTime: false, endTime: false});
    setShowAddModal(false);
    //FIXME: update start and enddate query params
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_MISCELLANEOUS(apiParams),
      exact: true,
    });
  }

  function handleSubmit() {
    if (!validateWorkSessionInput(formData, setFormErrors) || isPending) {
      return;
    }
    const payload = {
      start_time: formData.startTime,
      end_time: formData.endTime,
    };

    mutate({payload});
  }

  const {description, total_time_spent: timeSpent, entries, id: workId} = item;
  const workEntries = entries ?? [];

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setShowDetail(prev => !prev)}>
        <Text
          style={styles.text}
          numberOfLines={showDetail ? undefined : 1}
          ellipsizeMode={showDetail ? undefined : 'tail'}>
          {description}
        </Text>
        <Text style={styles.h2}>
          Total time spent: {formatDuration(timeSpent)}
        </Text>
        {showDetail && (
          <>
            <FlatList
              data={workEntries}
              keyExtractor={workItem => workItem.id}
              renderItem={({item: workItem, index}) => (
                <TimeLine
                  workId={workId}
                  item={workItem}
                  isLastItem={workEntries.length - 1 === index}
                  apiParams={apiParams}
                />
              )}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <NoDataFound containerStyle={styles.noData} />
              }
            />
            <View style={styles.btnContainer}>
              <Button
                onPress={() => setShowDescModal(true)}
                contentContainerStyle={styles.buttonContent}>
                <Text style={styles.buttonText}>Edit</Text>
              </Button>
              <Button
                onPress={() => setShowAddModal(true)}
                isLoading={isPending}
                gradientColor={COLORS.BLUE_GRADIENT}
                contentContainerStyle={styles.buttonContent}>
                <Text style={styles.buttonText}>Add Entry</Text>
              </Button>
            </View>
          </>
        )}
      </TouchableOpacity>
      <EditDescModal
        showDescModal={showDescModal}
        setShowDescModal={setShowDescModal}
        description={description}
        workId={workId}
        apiParams={apiParams}
      />
      <WorkSessionModal
        showModal={showAddModal}
        setShowModal={setShowAddModal}
        formValues={formData}
        formErrors={formErrors}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isPending={isPending}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: COLORS.BLACK,
    borderRadius: DEFAULT_BORDER_RADIUS,
    borderWidth: 1,
    borderColor: COLORS.GREY,
    marginVertical: 3,
    gap: 10,
  },
  text: {fontFamily: FONTS.BASE, color: COLORS.LIGHT_GREY},
  h2: {
    fontFamily: FONTS.FONT_600,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.LIGHT_GREY,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-end',
  },
  buttonContent: {paddingVertical: 10, paddingHorizontal: 10, width: 120},
  buttonText: {fontFamily: FONTS.BASE, fontWeight: '400', color: COLORS.WHITE},
});

TaskItem.propTypes = {
  item: PropTypes.object,
  apiParams: PropTypes.object,
};
