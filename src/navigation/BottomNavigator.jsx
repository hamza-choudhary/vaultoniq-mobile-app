import {BOTTOM_TABS_LABELS, COLORS, ROUTES} from '@constants';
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
      screenOptions={{headerShown: false, tabBarHideOnKeyboard: true, headerShadowVisible: false}}
      initialRouteName={ROUTES.DRAWER_NAVIGATOR}
      tabBar={props => <BottomTabsList {...props} />}>
      <BottomTab.Screen
        name={ROUTES.DRAWER_NAVIGATOR}
        component={DrawerNavigator}
        listeners={({navigation}) => ({
          tabPress: e => {
            if (navigation.isFocused()) {
              e.preventDefault();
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
                              routes: [{name: ROUTES.JOB_STACK}],
                              index: 0,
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
        options={{
          headerShadowVisible: false,
          tabBarLabel: BOTTOM_TABS_LABELS.BATCH_JOBS,
          headerShown: true,
          headerTitle: BOTTOM_TABS_LABELS.BATCH_JOBS,
          headerTitleAlign: 'center',
          headerStyle: {backgroundColor: COLORS.BLACK},
          headerTitleStyle: {color: COLORS.WHITE},
        }}
      />
      <BottomTab.Screen
        name={ROUTES.LOCATION}
        component={Location}
        options={{
          headerShadowVisible: false,
          tabBarLabel: BOTTOM_TABS_LABELS.LOCATION,
          headerShown: true,
          headerTitle: BOTTOM_TABS_LABELS.LOCATION,
          headerTitleAlign: 'center',
          headerStyle: {backgroundColor: COLORS.BLACK},
          headerTitleStyle: {color: COLORS.WHITE},
        }}
      />
      <BottomTab.Screen
        name={ROUTES.TECH_PAY_BULK}
        component={TechPayBulk}
        options={{
          headerShadowVisible: false,
          tabBarLabel: BOTTOM_TABS_LABELS.ANALYTICS,
          headerShown: true,
          headerTitle: BOTTOM_TABS_LABELS.ANALYTICS,
          headerTitleAlign: 'center',
          headerStyle: {backgroundColor: COLORS.BLACK},
          headerTitleStyle: {color: COLORS.WHITE},
        }}
      />
    </BottomTab.Navigator>
  );
}
