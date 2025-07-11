import {JOB_TOP_TAB_LABEL, ROUTES} from '@constants';
import {JobDetailProvider} from '@contexts';
import {TopBarList} from '@navigation/components/TopBarList';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  InviteAssistance,
  Notes,
  Overview,
  Parts,
  Phases,
  Photos,
  QualityControl,
  TechPay,
  Timer,
} from '@screens';
import PropTypes from 'prop-types';

const TopTabs = createMaterialTopTabNavigator();

export function JobTopTabs({route}) {
  const {jobId} = route.params;

  return (
    <JobDetailProvider jobId={jobId}>
      <TopTabs.Navigator
        screenOptions={{
          swipeEnabled: false,
          tabBarScrollEnabled: false,
          gestureHandlerProps: {enabled: false},
        }}
        initialRouteName={ROUTES.OVERVIEW}
        tabBar={TopBarList}>
        <TopTabs.Screen
          name={ROUTES.OVERVIEW}
          component={Overview}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.OVERVIEW}}
        />
        <TopTabs.Screen
          name={ROUTES.TIMER}
          component={Timer}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.TIMER}}
        />
        <TopTabs.Screen
          name={ROUTES.PHOTOS}
          component={Photos}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.PHOTOS}}
        />
        <TopTabs.Screen
          name={ROUTES.PARTS}
          component={Parts}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.PARTS}}
        />
        <TopTabs.Screen
          name={ROUTES.PHASES}
          component={Phases}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.PHASES}}
        />
        <TopTabs.Screen
          name={ROUTES.NOTES}
          component={Notes}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.NOTES}}
        />
        <TopTabs.Screen
          name={ROUTES.QUALITY_CONTROL}
          component={QualityControl}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.QUALITY_CONTROL}}
        />
        <TopTabs.Screen
          name={ROUTES.TECH_PAY}
          component={TechPay}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.TECH_PAY}}
        />
        <TopTabs.Screen
          name={ROUTES.INVITE_ASSISTANCE}
          component={InviteAssistance}
          options={{tabBarLabel: JOB_TOP_TAB_LABEL.INVITE_ASSISTANCE}}
        />
      </TopTabs.Navigator>
    </JobDetailProvider>
  );
}

JobTopTabs.propTypes = {
  route: PropTypes.object,
};
