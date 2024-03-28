import {NavigationContainer} from '@react-navigation/native';
import JobListTopTabs from './JobListTopTabs';

export default function JobListNavigation() {
  return (
    <NavigationContainer>
      <JobListTopTabs />
    </NavigationContainer>
  );
}
