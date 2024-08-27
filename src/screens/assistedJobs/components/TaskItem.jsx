import {Button, NoDataFound} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {
  formatDuration,
  formatFullDateTime,
  validateWorkSessionInput,
} from '@helpers';
import {API_ENDPOINTS, usePutMutation} from '@services';
import {genericErrorHandler, showToastAtEnd} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {TimeLine} from './TimeLine';
import {WorkSessionModal} from './WorkSessionModal';

export function TaskItem({item, refetch}) {
  const [showDetail, setShowDetail] = useState(false);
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

  function handleChange(name, value) {
    setFormData(prev => ({...prev, [name]: value}));
    setFormErrors(prev => ({...prev, [name]: false}));
  }

  function handleSuccess() {
    refetch();
    showToastAtEnd({
      type: 'success',
      text2: MESSAGES.SUCCESS_MISCELLANEOUS_ENTRY_ADDED,
    });
    setFormData({startTime: '', endTime: ''});
    setFormErrors({startTime: false, endTime: false});
    setShowAddModal(false);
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

  const {
    ro_number: roNumber,
    total_time_spent: timeSpent,
    entries,
    id: workId,
    created_at: createdAt,
    first_name: firstName,
    last_name: lastName,
  } = item;

  const workEntries = entries ?? [];

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setShowDetail(prev => !prev)}>
        <Text style={styles.h2}>
          RO {roNumber} {'(Hardcoded)'}
        </Text>
        <Text style={styles.h3}>
          From: {`${firstName} ${lastName}`} {'(Hardcoded)'}
        </Text>
        <Text style={styles.h3}>
          Created at: {formatFullDateTime(createdAt)}
        </Text>
        <Text style={styles.h3}>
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
                  refetch={refetch}
                />
              )}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <NoDataFound containerStyle={styles.noData} />
              }
            />
            <View style={styles.btnContainer}>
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
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    color: COLORS.WHITE,
    fontWeight: '700',
  },
  h3: {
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
  noData: {height: 'auto', backgroundColor: 'transparent'},
});

TaskItem.propTypes = {
  item: PropTypes.object,
  refetch: PropTypes.func,
};
