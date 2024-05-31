import {AppButton, NavigationButtons} from '@common/components';
import {useJobData} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS} from '@services/apiEndPoints';
import {usePostMutation} from '@services/networkRequestService';
import React, {useState} from 'react';
import {StyleSheet, TextInput, View} from 'react-native';

export default function Notes() {
  const [value, setValue] = useState('');
  const {data: job} = useJobData();
  const taskId = job?.task_id;
  const {mutate, data, isError, isPending} = usePostMutation(
    API_ENDPOINTS.CREATE_COMMENT(taskId),
    () => {
      //onSucess
      console.log('note created successfully');
    },
  );

  const handleSaveNotes = () => {
    const valueTokens = value.split(' ');
    mutate({
      payload: {
        title: valueTokens[0], //first word will be treated as title,
        text: value,
      },
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        multiline
        style={styles.input}
        placeholder="Add notes"
        placeholderTextColor={COLORS.DEFAULT_BORDER}
        textAlignVertical="top"
        value={value}
        onChangeText={text => setValue(text)}
      />
      <AppButton btnText={'Save notes'} onPress={handleSaveNotes} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    padding: '5%',
    gap: 20,
  },
  input: {
    flex: 1,
    borderColor: COLORS.DEFAULT_BORDER,
    borderWidth: 1,
    borderRadius: 7,
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.MEDIUM,
    fontFamily: FONTS.BASE,
    // fontSize: 18,
    padding: 20,
  },
});
