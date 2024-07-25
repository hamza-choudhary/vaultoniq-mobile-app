import {SearchWrapper} from 'common/components';
import {FlatList} from 'react-native';
import {SearchItem} from './components/SearchItem';

const CAR_DATA = [
  {
    id: 1,
    ro_number: 18398,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 2,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 3,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 4,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
  {
    id: 5,
    ro_number: 18398,
    model: 2023,
    name: 'BMW 5 Series Blue Variant M Converted',
    imageUrl:
      'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?cs=srgb&dl=pexels-mikebirdy-170811.jpg&fm=jpg',
    lot: 'C',
  },
  {
    id: 6,
    ro_number: 18521,
    model: 2023,
    name: 'Pagani Zonda EX Silva',
    imageUrl: 'https://cdn.motor1.com/images/mgl/g440ng/s3/rimac-nevera.jpg',
    lot: 'A',
  },
  {
    id: 7,
    ro_number: 18521,
    model: 2021,
    name: 'Mercedes AMG GT Modified Body Kit',
    imageUrl:
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?cs=srgb&dl=pexels-mikebirdy-3729464.jpg&fm=jpg',
    lot: 'B',
  },
  {
    id: 8,
    ro_number: 18521,
    model: 2022,
    name: 'Rolls Royce Ghost Luxury Special Edition',
    imageUrl:
      'https://www.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/images/car-reviews/first-drives/legacy/rolls_royce_phantom_top_10.jpg?itok=XjL9f1tx',
    lot: 'A',
  },
];

export default function Search() {
  return (
    <SearchWrapper>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={CAR_DATA}
        keyExtractor={item => item.id}
        renderItem={({item}) => <SearchItem item={item} />}
      />
    </SearchWrapper>
  );
}
