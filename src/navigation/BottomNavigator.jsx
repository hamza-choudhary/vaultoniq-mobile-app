import {BOTTOM_TABS_LABELS, ROUTES} from '@constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {CommonActions} from '@react-navigation/native';
import {Location, TechPayBulk} from '@screens';
import {initializePhotoUploadService} from '@services';
import {useEffect} from 'react';
import {BatchJobStack} from './batchJob/BatchJobStack';
import {BottomTabsList} from './components/BottomTabsList';
import {DrawerNavigator} from './DrawerNavigator';

const BottomTab = createBottomTabNavigator();

export function BottomNavigator() {
  useEffect(() => {
    initializePhotoUploadService();
  }, []);

  return (
    <BottomTab.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ROUTES.DRAWER_NAVIGATOR}
      tabBar={props => <BottomTabsList {...props} />}>
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
        listeners={({navigation}) => ({
          tabPress: e => {
            if (navigation.isFocused()) {
              e.preventDefault();
              // Reset the entire navigation stack to go to the first screen in top tabs
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: ROUTES.DRAWER_NAVIGATOR,
                      state: {
                        routes: [
                          {
                            name: ROUTES.JOB_LIST_TOP_TABS,
                            state: {
                              routes: [
                                {name: ROUTES.JOB_STACK}, // First tab in top tabs
                                {name: ROUTES.ADDITIONAL_JOBS},
                                {name: ROUTES.ASSISTED_JOBS},
                              ],
                              index: 0, // This ensures we go to the first tab (JOB_STACK)
                            },
                          },
                        ],
                        index: 0,
                      },
                    },
                  ],
                }),
              );
            }
          },
        })}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.HOME}}
      />
      <BottomTab.Screen
        name={ROUTES.BATCH_JOB_STACK}
        component={BatchJobStack}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.BATCH_JOBS}}
      />
      <BottomTab.Screen
        name={ROUTES.LOCATION}
        component={Location}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.LOCATION}}
      />
      <BottomTab.Screen
        name={ROUTES.TECH_PAY_BULK}
        component={TechPayBulk}
        options={{tabBarLabel: BOTTOM_TABS_LABELS.ANALYTICS}}
      />
    </BottomTab.Navigator>
  );
}
