import {COLORS, DEFAULT_BORDER_RADIUS, FONTS, MESSAGES} from '@constants';
import {formatDuration, formatFullDateTime} from '@helpers';
import {API_ENDPOINTS, QUERY_KEYS, usePutMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler} from '@utils';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/FontAwesome';
import {validateTimeInput} from './helper';
import {WorkSessionModal} from './WorkSessionModal';

export function TimeLine({item, isLastItem, workId}) {
  const {start_time: startTime, end_time: endTime, duration, id} = item;

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    startTime: startTime ? new Date(startTime) : '',
    endTime: endTime ? new Date(endTime) : '',
  });
  const [formErrors, setFormErrors] = useState({
    startTime: false,
    endTime: false,
  });
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_EDIT_MISCELLANEOUS_ENTRY({workId: workId, sessionId: id}),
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
      text2: MESSAGES.SUCCESS_MISCELLANEOUS_ENTRY_UPDATED,
    });
    setFormData({startTime: '', endTime: ''});
    setFormErrors({startTime: false, endTime: false});
    setShowModal(false);
    //FIXME: update start and enddate query params
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_MISCELLANEOUS,
      exact: true,
    });
  }

  function handleSubmit() {
    if (!validateTimeInput(formData, setFormErrors) || isPending) {
      return;
    }
    const payload = {
      start_time: formData.startTime,
      end_time: formData.endTime,
    };

    mutate({payload});
  }

  useEffect(() => {
    setFormData({
      startTime: startTime ? new Date(startTime) : '',
      endTime: endTime ? new Date(endTime) : '',
    });
  }, [startTime, endTime]);

  return (
    <>
      <View style={styles.timelineContainer}>
        <View style={styles.dotContainer}>
          <View style={styles.dot} />
          {!isLastItem && <View style={styles.lineBorder} />}
        </View>
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={styles.h3}>
              Time spent: {formatDuration(duration)}
            </Text>
            <TouchableOpacity
              onPress={() => setShowModal(true)}
              style={styles.button}>
              <Icon name="edit" size={25} color={COLORS.ORANGE} />
            </TouchableOpacity>
          </View>
          <View style={styles.gap2}>
            {startTime && (
              <View style={styles.textContainer}>
                <Text style={styles.text}>{formatFullDateTime(startTime)}</Text>
                <Text style={styles.text}>started at</Text>
              </View>
            )}
            {endTime && (
              <View style={styles.textContainer}>
                <Text style={[styles.text, styles.textLight]}>
                  {formatFullDateTime(endTime)}
                </Text>
                <Text style={[styles.text, styles.textLight]}>finished at</Text>
              </View>
            )}
          </View>
          <View style={styles.separator} />
        </View>
      </View>
      <WorkSessionModal
        formErrors={formErrors}
        formValues={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isPending={isPending}
        setShowModal={setShowModal}
        showModal={showModal}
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
  h3: {
    fontFamily: FONTS.BASE,
    fontWeight: '500',
    color: COLORS.LIGHT_GREY,
    flex: 1,
  },
  timelineContainer: {flexDirection: 'row', gap: 15},
  dotContainer: {alignItems: 'center', overflow: 'hidden'},
  dot: {
    width: 16,
    height: 16,
    backgroundColor: COLORS.LIGHT_BLUE,
    borderRadius: 40,
  },
  lineBorder: {
    flex: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.GREY,
    borderStyle: 'solid',
    gap: 10,
  },
  contentContainer: {gap: 8, flex: 1},
  textContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  textLight: {color: COLORS.LIGHT_GREY},
  separator: {
    borderBottomColor: COLORS.GREY,
    borderBottomWidth: 1,
    marginTop: 6,
    marginBottom: 12,
  },
  header: {flexDirection: 'row', justifyContent: 'space-between'},
  button: {
    height: 35,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

TimeLine.propTypes = {
  item: PropTypes.object,
  isLastItem: PropTypes.bool,
  workId: PropTypes.number,
};
