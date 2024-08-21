import {ROUTES} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {BatchJobTopTabs} from './BatchJobTopTabs';

const Stack = createNativeStackNavigator();

export function BatchJobStack() {
  return (
    //FIXME: try using topTabs directly without any stack navigator
    <Stack.Navigator
      initialRouteName={ROUTES.BATCH_JOB_TOP_TABS}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={ROUTES.BATCH_JOB_TOP_TABS}
        component={BatchJobTopTabs}
      />
    </Stack.Navigator>
  );
}
