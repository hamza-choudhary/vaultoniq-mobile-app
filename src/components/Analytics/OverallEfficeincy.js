import {StyleSheet, Text, View} from 'react-native';

import {COLORS, FONT_SIZE, MID_SPACING} from '../../utils/ui-constants';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import GraphContainer from './GraphContainer';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useState} from 'react';

const OverallEfficeincy = () => {
  const [currentData, setCurrentData] = useState([
    {
      value: 100,
    },
    {
      value: 120,
    },
    {
      value: 210,
    },
    {
      value: 250,
    },
    {
      value: 320,
    },
    {
      value: 310,
    },
    {
      value: 270,
    },
    {
      value: 240,
    },
    {
      value: 130,
    },
    {
      value: 120,
    },
    {
      value: 100,
    },
    {
      value: 210,
    },
    {
      value: 270,
    },
    {
      value: 240,
    },
    {
      value: 120,
    },
    {
      value: 100,
    },
    {
      value: 210,
    },
    {
      value: 20,
    },
    {
      value: 100,
    },
  ]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Overall Efficiency</Text>

      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>254%</Text>
        <View style={styles.trendsContainer}>
          <View style={styles.trendItem}>
            <MaterialIcons
              name="arrow-drop-up"
              color={'rgb(84,219,23)'}
              size={hp(2.75)}
            />
            <Text style={styles.trendText}>23% month</Text>
          </View>
          <View style={styles.trendItem}>
            <MaterialIcons
              name="arrow-drop-up"
              color={'rgb(84,219,23)'}
              size={hp(2.75)}
            />
            <Text style={styles.trendText}>8% year</Text>
          </View>
        </View>
      </View>

      <View style={styles.allChartsContainer}>
        <GraphContainer
          label={'All levels'}
          data={currentData}
          color={'rgb(84,219,23)'}
          value={254}
        />
        <GraphContainer
          label={'Level 1'}
          data={currentData}
          color={'#e1c850'}
          value={349}
        />
        <GraphContainer
          label={'Level 2'}
          data={currentData}
          color={'rgb(84,219,23)'}
          value={225}
        />
        <GraphContainer
          label={'Level 3'}
          data={currentData}
          color={'rgb(84,219,23)'}
          value={127}
        />
      </View>
    </View>
  );
};

export default OverallEfficeincy;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // height: hp(62),
    backgroundColor: 'red',
    backgroundColor: COLORS.BG_BASE,
    padding: MID_SPACING,
  },

  title: {
    fontSize: hp(3),
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },

  statsContainer: {
    // backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    marginVertical: hp(2),
  },

  statsText: {
    fontSize: hp(3.25),
    color: COLORS.LIGHT_GREY,
  },

  trendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  trendText: {
    color: COLORS.LIGHT_GREY,
    fontSize: FONT_SIZE.BASE_MD,
  },

  allChartsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    justifyContent: 'space-between',
    gap: hp(2.5),
  },
});
