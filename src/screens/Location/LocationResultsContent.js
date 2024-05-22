import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import AntIcons from 'react-native-vector-icons/AntDesign';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING} from '../../utils/ui-constants';
import AppDescription from '../../components/AppDescription';

const LocationResultsContent = ({resultsCount}) => {
  return (
    <View style={styles.container}>
      <View>
        <AntIcons
          name="exclamationcircleo"
          size={FONT_SIZE.LARGE}
          color={COLORS.YELLOW}
        />
      </View>
      <View>
        <Text style={styles.title}>{resultsCount} Results</Text>
        <AppDescription
          description={
            'Try narrowing down your resukts. Search for information like RO number or owner name.'
          }
        />
      </View>
    </View>
  );
};

export default LocationResultsContent;

const styles = StyleSheet.create({
  container: {
    padding: MID_SPACING,
    flexDirection: 'row',
    gap: 10,
  },

  title: {
    fontSize: FONT_SIZE.BASE_MD,
    textTransform: 'uppercase',
    fontFamily: FONTS.BOLD,
    color: COLORS.YELLOW,
  },
});
