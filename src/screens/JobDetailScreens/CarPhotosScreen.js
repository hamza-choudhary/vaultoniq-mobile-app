import React from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../../utils/ui-constants';


const PhotosScreenImageContainer = ({label, image, width, height}) => {
  return (
    <TouchableOpacity
      style={{
        width: width || '100%',
        height: height || '18%',
        borderWidth: 1,
        borderColor: COLORS.DEFAULT_BORDER,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}>
      {image ? (
        <ImageBackground
          source={image}
          resizeMode="cover"
          style={{
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}>
          <Text
            style={{
              color: COLORS.WHITE,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              padding: '7%',
              width: '100%',
              textAlign: 'center',
            }}>
            {label}
          </Text>
        </ImageBackground>
      ) : (
        <Text
          style={{
            color: COLORS.WHITE,
            marginBottom: '7%',
          }}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const ExteriorSection = props => {
  return (
    <View
      style={
        {
          // flex: 1,
          // width: '100%',
          // height: '90%',
          // padding: '5%',
          // borderWidth: 1,
          // borderColor: COLORS.DEFAULT_BORDER,
          // borderRadius: 8,
          // backgroundColor: 'yellow',
        }
      }>
      <Text style={styles.sectionTitle}>Exterior</Text>
      <View style={styles.imagesContainer}>
        <View style={styles.col1}>
          <PhotosScreenImageContainer label={'left front'} />
          <PhotosScreenImageContainer
            label={'left fender'}
            image={{
              uri: 'https://media.npr.org/assets/img/2021/06/08/20210607_184450-2e240569e1dc66bcff31f74bc88fb1d5c301686b.jpg',
            }}
          />
          <PhotosScreenImageContainer
            label={'left'}
            image={{
              uri: 'https://c8.alamy.com/comp/2C5TTDN/car-crash-air-bags-fired-close-up-car-accident-side-view-of-wrecked-car-destroyed-vehicle-from-high-speed-collision-2C5TTDN.jpg',
            }}
          />
          <PhotosScreenImageContainer label={'left QP'} />
          <PhotosScreenImageContainer label={'left rear'} />
        </View>
        <View style={styles.col2}>
          <PhotosScreenImageContainer
            label={'front'}
            image={{
              uri: 'https://www.shutterstock.com/image-photo/front-view-close-crashed-car-600nw-729198382.jpg',
            }}
          />
          <Image
            style={styles.carImg}
            source={require('../../assets/car-icon-image.png')}
          />
          <PhotosScreenImageContainer label={'rear'} />
        </View>
        <View style={styles.col3}>
          <PhotosScreenImageContainer label={'right front'} />
          <PhotosScreenImageContainer label={'right fender'} />
          <PhotosScreenImageContainer label={'right'} />
          <PhotosScreenImageContainer label={'right QP'} />
          <PhotosScreenImageContainer label={'right rear'} />
        </View>
      </View>
    </View>
  );
};

const InteriorSection = props => {
  return (
    <View
      style={{
        flex: 1,
        // width: '100%',
        // height: '100%',
        padding: '5%',
        borderWidth: 1,
        borderColor: COLORS.DEFAULT_BORDER,
        borderRadius: 8,
        backgroundColor: COLORS.BG_DARK,
        gap: 10,
      }}>
      {/* section header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text style={styles.sectionTitle}>Interior</Text>
      </View>
      {/* images container */}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignContent: 'center',
          gap: 10,
        }}>
        {/* <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={'30%'}
          height={'85%'}
        /> */}
        <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={'30%'}
          height={'85%'}
        />
        <PhotosScreenImageContainer
          label={'dashboard'}
          image={{
            uri: 'https://static.toiimg.com/thumb/msid-98827588,width-1280,height-720,resizemode-4/98827588.jpg',
          }}
          width={'30%'}
          height={'85%'}
        />

        <TouchableOpacity
          style={{
            width: '30%',
            height: '85%',
            borderWidth: 1,
            borderColor: COLORS.DEFAULT_BORDER,
            borderRadius: 5,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="add-circle" size={30} color={COLORS.WHITE} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const data = [
  {type: 'ExteriorSection', key: '1'},
  {type: 'InteriorSection', key: '2'},
];
const renderItem = ({item}) => {
  // Check the type of component to render based on the item's type
  switch (item.type) {
    case 'ExteriorSection':
      return <ExteriorSection />;
    case 'InteriorSection':
      return <InteriorSection />;
    default:
      return null;
  }
};
const CarPhotosScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* <ScrollView
        // style={styles.container}
        showsVerticalScrollIndicator={true}
        scrollEnabled={true}> */}

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.key}
      />
      {/* <View style={{flex: 5, backgroundColor: 'red'}}>
        <ExteriorSection />
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
        <View>
          <Text style={{width: 50, textAlign: 'center'}}>Hello</Text>
        </View>
        <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
      </View>
      <View style={{flex: 2, backgroundColor: 'darkorange'}}>
        <InteriorSection />
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
        <View>
          <Text style={{width: 50, textAlign: 'center'}}>Hello</Text>
        </View>
        <View style={{flex: 1, height: 1, backgroundColor: 'black'}} />
      </View>
      <View style={{flex: 1, backgroundColor: 'green'}}>
        <ExteriorSection />
      </View> */}
      {/* </ScrollView> */}
    </SafeAreaView>
  );
};

export default CarPhotosScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'center',
    backgroundColor: 'red',
    padding: '5%',
    gap: 20,
    // backgroundColor: 'violet',
  },
  sectionTitle: {
    fontSize: 24,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: '5%',
    flex: 1,
    // backgroundColor: 'dodgerblue',
  },
  col1: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'teal',
  },
  col2: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'tomato',
  },
  col3: {
    flex: 0.3,
    gap: 13,
    justifyContent: 'center',
    // backgroundColor: 'gold',
  },

  carImg: {
    width: '100%',
    height: '57.3%',
    objectFit: 'contain',
  },
});
