import {Button} from '@common/components';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
  ROUTES,
} from '@constants';
import {useNavigation} from '@react-navigation/native';
import {API_ENDPOINTS, QUERY_KEYS, usePutMutation} from '@services';
import {useQueryClient} from '@tanstack/react-query';
import {genericErrorHandler, isIOS} from '@utils';
import PropTypes from 'prop-types';
import {useState} from 'react';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Notes} from './components/Notes';
import {Photos} from './components/Photos';
import {Time} from './components/Time';
import {Vehicle} from './components/Vehicle';

export default function Review({route}) {
  const {job, time} = route.params;
  const [notes, setNotes] = useState(job?.notes || '');
  const navigation = useNavigation();
  const queryClient = useQueryClient();

  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_JOB(job.job_id),
    successHandler,
    genericErrorHandler,
  );

  function successHandler() {
    queryClient.invalidateQueries({
      queryKey: QUERY_KEYS.GET_CLOCKED_JOB_LIST,
      exact: true,
    });
    navigation.navigate(ROUTES.JOB_STACK, {screen: ROUTES.JOB_LIST});
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_JOB_COMPLETED});
  }

  function handleSubmit() {
    if (!job.job_id || isPending) {
      return;
    }
    let newNotes = notes === job?.notes ? '' : notes;
    mutate({payload: {is_task_finished: true, notes: newNotes}});
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={isIOS() ? 'padding' : 'height'}
        keyboardVerticalOffset={50}
        style={styles.keyboardAvoidingView}>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          <Vehicle
            vehicle={job.car}
            roNumber={job.ro_number}
            color={job.exterior_color}
          />
          <Time time={time} />
          <Photos photos={job.images} />
          <Notes value={notes} setNotes={setNotes} />
          <View style={styles.btnContainer}>
            <Button
              style={styles.resetBtn}
              onPress={() => navigation.goBack()}
              gradientColor={[COLORS.BG_BASE, COLORS.BG_BASE]}>
              <View style={styles.txtContainer}>
                <AntDesign name="left" color={COLORS.WHITE} size={20} />
                <Text style={styles.btnTxt}>Back</Text>
              </View>
            </Button>
            <Button
              isLoading={isPending}
              disabled={isPending || !job.job_id}
              onPress={handleSubmit}
              style={styles.actionBtn}
              gradientColor={COLORS.BLUE_GRADIENT}>
              <Text style={styles.btnTxt}>submit report</Text>
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {backgroundColor: COLORS.BG_BASE, flex: 1},
  container: {flex: 1, paddingHorizontal: 10, paddingVertical: 10},
  keyboardAvoidingView: {flex: 1},
  btnContainer: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: hp(2),
  },
  actionBtn: {flex: 1},
  resetBtn: {flex: 0.6},
  gradient: {borderRadius: DEFAULT_BORDER_RADIUS},
  btnTxt: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.FONT_600,
    textTransform: 'capitalize',
  },
  txtContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});

Review.propTypes = {
  time: PropTypes.number,
  route: PropTypes.object,
};
