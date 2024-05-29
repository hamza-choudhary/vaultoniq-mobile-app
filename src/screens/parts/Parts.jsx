import {getJobDetailsRequest} from '@api';
import {NoDataFound} from '@common/components';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import axios from 'axios';
import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {FlatList, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {PartItem} from './components/PartItem';

export default function Parts({route}) {
  const jobId = route.params?.job?.id;
  console.log(jobId);

  const [partsData, setPartsData] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const source = axios.CancelToken.source();

    (async () => {
      setIsLoading(true);
      try {
        const response = await getJobDetailsRequest(jobId, source.token);
        setPartsData(response.data.parts);

        setError(null);
        setIsLoading(false);
      } catch (catchError) {
        setError(catchError.message);
        setIsLoading(false);
      }
    })();

    return () => {
      source.cancel('parts unmounted');
    };
  }, [jobId]);

  if (!isLoading && !partsData.length) {
    return <NoDataFound />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.h1}>Parts</Text>
        <FlatList
          data={partsData}
          keyExtractor={item => item.id}
          renderItem={({item}) => <PartItem item={item} />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_BASE,
  },
  innerContainer: {
    paddingHorizontal: hp(2),
  },
  h1: {
    color: COLORS.WHITE,
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    marginTop: hp(2),
    marginBottom: hp(1),
  },
});

Parts.propTypes = {
  route: PropTypes.object,
};
