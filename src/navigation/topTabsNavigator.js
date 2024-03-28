import {Text, View} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

import {Color} from '../utils/colors';
import LoginScreen from '../screens/LoginScreen';
import OverviewScreen from '../screens/OverviewScreen';

const CustomLabel = ({label, focused}) => {
  return (
    <View style={{position: 'relative', height: '100%'}}>
      <Text
        style={{
          color: focused ? Color.white : 'gray',
        }}>
        {label}
      </Text>
      {!focused && (
        <View
          style={{
            width: '120%',
            height: 5,
            backgroundColor: '#999',
            position: 'absolute',
            bottom: -9,
            left: '-5%',
          }}
        />
      )}
    </View>
  );
};

const Overview = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{fontSize: 24, color: Color.white}}>Overview</Text>
    </View>
  );
};
const Vehicle = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{fontSize: 24, color: Color.white}}>Vehicle</Text>
    </View>
  );
};
const Options = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{fontSize: 24, color: Color.white}}>Options</Text>
    </View>
  );
};

const Tab = createMaterialTopTabNavigator();

function TopTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: Color.background,
        },
        tabBarLabelStyle: {
          color: Color.white,
        },
        tabBarIndicatorStyle: {
          height: 5,
          backgroundColor: '#4582ca',
        },
        // tabBarLabel: ({focused}) => <CustomLabel label={}/>,
        // tabBarIndicator: () => {
        //   return (
        //     <View
        //       style={{width: '10%', height: 2, backgroundColor: 'dodgerblue'}}
        //     />
        //   );
        // },
      }}>
      <Tab.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{
          tabBarLabel: ({focused}) => (
            <CustomLabel label={'Login'} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="OverviewScreen"
        component={OverviewScreen}
        options={{
          tabBarLabel: ({focused}) => (
            <CustomLabel label={'Overview'} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Vehicle"
        component={Vehicle}
        options={{
          tabBarLabel: ({focused}) => (
            <CustomLabel label={'Vehicle'} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Options"
        component={Options}
        options={{
          tabBarLabel: ({focused}) => (
            <CustomLabel label={'Options'} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default TopTabs;
