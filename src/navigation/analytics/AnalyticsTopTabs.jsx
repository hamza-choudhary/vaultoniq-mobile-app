import {ANALYTICS_TAB_LABEL} from '@constants';
import {ROUTES} from '@constants/routes';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Efficiency, TechPayBulk} from '@screens';
const TopTabs = createMaterialTopTabNavigator();

export function AnalyticsTopTabs() {
  return (
    <TopTabs.Navigator tabBar={props => <TopBarList {...props} />}>
      <TopTabs.Screen
        name={ROUTES.EFFICIENCY}
        component={Efficiency}
        //FIXME: create a constant label
        options={{tabBarLabel: ANALYTICS_TAB_LABEL.EFFICIENCY}}
      />
      <TopTabs.Screen
        name={ROUTES.TECH_PAY_BULK}
        component={TechPayBulk}
        options={{tabBarLabel: ANALYTICS_TAB_LABEL.PAY}}
      />
    </TopTabs.Navigator>
  );
}
