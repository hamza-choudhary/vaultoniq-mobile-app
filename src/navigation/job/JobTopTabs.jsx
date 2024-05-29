import {JOB_TOP_TAB_LABEL} from '@constants/jobTopTabs';
import {ROUTES} from '@constants/routes';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  Notes,
  Overview,
  Parts,
  Phases,
  Photos,
  QualityControl,
  TechPay,
  Timer,
} from '@screens/index';
import PropTypes from 'prop-types';

const TopTabs = createMaterialTopTabNavigator();

export function JobTopTabs({route}) {
  const {job} = route.params;

  return (
    <TopTabs.Navigator
      initialRouteName={ROUTES.OVERVIEW}
      tabBar={props => <TopBarList {...props} />}>
      <TopTabs.Screen
        name={ROUTES.OVERVIEW}
        component={Overview}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.OVERVIEW}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.PHOTOS}
        component={Photos}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.PHOTOS}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.TIMER}
        component={Timer}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.TIMER}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.PARTS}
        component={Parts}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.PARTS}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.PHASES}
        component={Phases}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.PHASES}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.NOTES}
        component={Notes}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.NOTES}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.QUALITY_CONTROL}
        component={QualityControl}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.QUALITY_CONTROL}}
        initialParams={{job}}
      />
      <TopTabs.Screen
        name={ROUTES.TECH_PAY}
        component={TechPay}
        options={{tabBarLabel: JOB_TOP_TAB_LABEL.TECH_PAY}}
        initialParams={{job}}
      />
    </TopTabs.Navigator>
  );
}

JobTopTabs.propTypes = {
  route: PropTypes.object,
};
