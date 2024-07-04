import {AppTitle, Dropdown, ItemSeparator} from '@common/components';
import {COLORS, FONT_SIZE, FONTS, MID_SPACING, XSM_SPACING} from '@constants';
import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import QCItem from './components/QCItem';
import {SafeAreaView} from 'react-native';

export default function QualityControl() {
  return (
    <SafeAreaView style={styles.container}>
      <AppTitle title={'QC Chekclist'} />
      <ItemSeparator />

      <FlatList
        data={qcData}
        keyExtractor={item => item.id}
        renderItem={({item}) => <QCItem item={item} />}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
    paddingHorizontal: XSM_SPACING,
    paddingVertical: MID_SPACING,
  },

  qcItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: hp(1),
  },

  qcNumber: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
  qcText: {
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
    flex: 1,
  },

  selectedItem: {
    color: COLORS.GREY,
  },

  dropdownContainer: {
    flex: 0.5,
  },
});
