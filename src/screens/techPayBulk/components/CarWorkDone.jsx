import {COLORS} from '@constants';
import {FONT_SIZE, FONTS} from '@constants/ui';
import {limitToTwoDecimalPlaces} from '@utils/limitToTwoDecimalPlaces';
import PropTypes from 'prop-types';
import {FlatList, StyleSheet, Text, View} from 'react-native';

export default function CarWorkDone({data}) {
  return (
    <View style={styles.container}>
      <View style={styles.topBorder} />
      <FlatList
        data={data}
        keyExtractor={item => item.task_id}
        renderItem={({item}) => <WorkDoneItem item={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function WorkDoneItem({item}) {
  const carName = `${item?.car?.year} ${item?.car?.brand?.name}`;
  return (
    <View style={styles.work}>
      <Text style={styles.name}>{carName}</Text>
      {item?.estimated_time && (
        <Text style={styles.hours}>
          {limitToTwoDecimalPlaces(+item?.estimated_time)} hrs
        </Text>
      )}
      <Text style={styles.ro_number}>RO # {item?.ro_number}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  work: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderColor: COLORS.GREY,
    marginHorizontal: 10,
    gap: 3,
  },
  topBorder: {
    marginHorizontal: 5,
    borderTopWidth: 1,
    borderColor: COLORS.GREY,
  },
  name: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE_MD,
  },
  ro_number: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.XSM,
  },
  hours: {
    color: COLORS.GREY,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.BASE,
  },
});

CarWorkDone.propTypes = {
  data: PropTypes.array,
};

WorkDoneItem.propTypes = {
  item: PropTypes.object,
};
