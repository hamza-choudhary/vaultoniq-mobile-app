import {COLORS, FONT_SIZE, FONTS} from '@constants';
import PropTypes from 'prop-types';
import React, {useEffect, useMemo, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import FastImage from 'react-native-fast-image';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Entypo';

export function Photos({photos}) {
  const [showMore, setShowMore] = useState(false);

  const photosData = useMemo(() => {
    return showMore ? photos : photos.slice(0, 3);
  }, [showMore, photos]);

  // useEffect(() => {
  //   const imageSources = photos.map(image => ({
  //     uri: image.url,
  //   }));

  //   FastImage.preload(imageSources);
  // }, [photos]);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Photos</Text>
      {photos.length < 1 && (
        <Text style={styles.textSecondary}>No images found.</Text>
      )}
      <FlatList
        data={photosData}
        renderItem={({item, index}) => (
          <PhotoItem
            item={item}
            setShowMore={setShowMore}
            showMoreBtn={!showMore && index === 2 && photos.length > 3}
            length={photos.length - 3}
          />
        )}
        keyExtractor={item => item.id}
        numColumns={3}
        scrollEnabled={false}
      />
      {showMore && (
        <TouchableOpacity
          style={styles.showLessBtn}
          onPress={() => setShowMore(false)}>
          <Icon name="chevron-up" color={COLORS.BLUE} size={20} />
          <Text style={styles.showLessText}>Show Less</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

function PhotoItem({item, setShowMore, showMoreBtn, length}) {
  return (
    <TouchableOpacity
      style={styles.imageContainer}
      onPress={() => showMoreBtn && setShowMore(true)}>
      {/* <FastImage
        source={{uri: item?.url}}
        style={styles.image}
        resizeMode={FastImage.resizeMode.cover}
      /> */}
      {showMoreBtn && (
        <View style={styles.plusOverlay}>
          <Text style={styles.plusText}>+{length}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {gap: 5, marginVertical: 10},
  h1: {
    fontFamily: FONTS.BOLD,
    fontSize: FONT_SIZE.LARGE,
    color: COLORS.WHITE,
    textTransform: 'capitalize',
  },
  imageContainer: {
    width: wp(30),
    height: wp(30),
    marginRight: wp(2),
    marginTop: wp(2),
    position: 'relative',
  },
  image: {width: '100%', height: '100%'},
  plusOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZE.LARGE,
    fontWeight: '600',
    fontFamily: FONTS.BASE,
  },
  showLessBtn: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  showLessText: {
    color: COLORS.BLUE,
    fontFamily: FONTS.BASE,
    fontSize: FONT_SIZE.MEDIUM,
    fontWeight: '600',
  },
  textSecondary: {
    fontFamily: FONTS.BASE,
    color: COLORS.GREY,
    fontWeight: '600',
  },
});

Photos.propTypes = {
  photos: PropTypes.array,
};
PhotoItem.propTypes = {
  item: PropTypes.object,
  setShowMore: PropTypes.func,
  showMoreBtn: PropTypes.bool,
  length: PropTypes.number,
};
