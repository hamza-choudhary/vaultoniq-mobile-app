import {
  Button,
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {useJobData} from '@common/hooks';
import {
  COLORS,
  DEFAULT_BORDER_RADIUS,
  FONT_SIZE,
  FONTS,
  MESSAGES,
} from '@constants';
import {useFocusEffect} from '@react-navigation/native';
import {API_ENDPOINTS, usePutMutation} from '@services';
import {genericErrorHandler} from '@utils';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

const {height: HEIGHT} = Dimensions.get('window');

export default function Notes() {
  const {data: job, isLoading, isError, refetch, isRefetching} = useJobData();
  const [notes, setNotes] = useState('');
  const scrollViewRef = useRef(null);
  const textInputRef = useRef(null);
  const {isPending, mutate} = usePutMutation(
    API_ENDPOINTS.PUT_JOB(job?.job_id),
    handleSuccess,
    genericErrorHandler,
  );
  const notesData = job?.notes;

  function handleChange(inputValue) {
    setNotes(inputValue);
  }

  function handleSubmit() {
    if (isLoading || isPending || !job?.job_id) {
      return;
    }
    mutate({payload: {is_task_finished: false, notes: notes}});
  }

  function handleSuccess() {
    refetch();
    Toast.show({type: 'success', text2: MESSAGES.SUCCESS_NOTES_UPDATED});
  }

  useEffect(() => {
    if (!isLoading) {
      setNotes(notesData);
    }
  }, [notesData, isLoading]);

  useEffect(() => {
    const keyboardDidShow = Keyboard.addListener('keyboardDidShow', () => {
      scrollViewRef.current?.scrollToEnd({animated: true});
    });

    return () => {
      keyboardDidShow.remove();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        Keyboard.dismiss();
      };
    }, []),
  );

  if (isError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
        keyboardVerticalOffset={HEIGHT * 0.2}>
        <ScrollView
          ref={scrollViewRef}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshController
              refreshing={isRefetching}
              onRefresh={onRefresh}
            />
          }>
          <TextInput
            ref={textInputRef}
            multiline
            style={styles.input}
            placeholder="Add notes"
            placeholderTextColor={COLORS.GREY}
            textAlignVertical="top"
            value={notes}
            onChangeText={handleChange}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View style={styles.btnContainer}>
            <Button
              gradientColor={COLORS.BLUE_GRADIENT}
              contentContainerStyle={styles.btnContainer}
              onPress={handleSubmit}
              isLoading={isPending}>
              <Text style={styles.btn}>Update Notes</Text>
            </Button>
          </View>
          <LoadingSpinner isLoading={isLoading} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  flex: {flex: 1},
  scrollView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  input: {
    flex: 1,
    borderColor: COLORS.GREY,
    borderWidth: 1,
    borderRadius: DEFAULT_BORDER_RADIUS,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    padding: 10,
    width: '100%',
    minHeight: 200,
  },
  btn: {
    fontFamily: FONTS.BASE,
    fontWeight: '600',
    color: COLORS.WHITE,
    textAlign: 'center',
  },
  btnContainer: {width: '100%'},
});
