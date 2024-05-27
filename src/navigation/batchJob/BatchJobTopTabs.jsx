import {ROUTES} from '@constants/routes';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {BatchJobs} from '@screens';
const TopTabs = createMaterialTopTabNavigator();

export function BatchJobTopTabs() {
  return (
    <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
      <TopTabs.Screen
        name={ROUTES.PRIME}
        component={BatchJobs}
        options={{tabBarLabel: 'PRIME'}}
      />
      <TopTabs.Screen
        name={ROUTES.PAINT}
        component={BatchJobs}
        options={{tabBarLabel: 'PAINT'}}
      />
      <TopTabs.Screen
        name={ROUTES.BUFF}
        component={BatchJobs}
        options={{tabBarLabel: 'BUFF'}}
      />
    </TopTabs.Navigator>
  );
}
