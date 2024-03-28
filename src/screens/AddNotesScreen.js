import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {Color} from '../utils/colors';
import NavigationButtons from '../components/NavigationButtons';

const AddNotesScreen = () => {
  const [value, setValue] = useState('');
  console.log('value === ', value);
  return (
    <View style={styles.container}>
      <TextInput
        multiline
        style={styles.input}
        placeholder="Add notes"
        placeholderTextColor={Color.borderGray}
        textAlignVertical="top"
        value={value}
        onChangeText={text => setValue(text)}
      />
      <NavigationButtons />
    </View>
  );
};

export default AddNotesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
    padding: '5%',
  },
  input: {
    flex: 1,
    borderColor: Color.borderGray,
    borderWidth: 1,
    borderRadius: 7,
    color: Color.white,
    fontSize: 18,
    padding: 20,
  },
});
