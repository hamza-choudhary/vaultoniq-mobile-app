import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {ANALYTICS_MANUFACTURERS} from '../../constants/dummy-data';
import {COLORS, FONT_SIZE, MID_SPACING} from '../../constants/ui';
import ProgressBar from './ProgressBar';

const ByManufacturer = ({title, data}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View>
        <FlatList
          data={data}
          renderItem={({item}) => (
            <View style={styles.dataItem}>
              <Text style={styles.itemText}>{item?.name}</Text>
              <View style={styles.progressContainer}>
                <ProgressBar value={item?.value} />
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default ByManufacturer;

const styles = StyleSheet.create({
  container: {
    padding: MID_SPACING,
    gap: hp(1.75),
  },
  title: {
    fontSize: FONT_SIZE.XL,
    fontWeight: '600',
    color: COLORS.WHITE,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(0.5),
  },
  itemText: {
    fontSize: FONT_SIZE.BASE,
    color: COLORS.WHITE,
    flex: 0.3,
  },
  progressContainer: {
    flex: 0.7,
  },
});
