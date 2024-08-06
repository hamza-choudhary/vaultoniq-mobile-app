import {ErrorContainer, RefreshController} from '@common/components';
import {COLORS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {useCallback, useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import {CalendarPicker} from './components/CalendarPicker';
import {TimeDetail} from './components/TimeDetail';

export default function Attendance() {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDay, setSelectedDay] = useState(today);

  const {
    data: rawData,
    isError,
    isLoading,
    isRefetching,
    refetch,
  } = useGetQuery(
    QUERY_KEYS.GET_ATTENDANCE({start: selectedDay, end: selectedDay}),
    API_ENDPOINTS.GET_ATTENDANCE,
    {start_date: selectedDay, end_date: selectedDay},
  );

  const handlePress = useCallback(day => {
    setSelectedDay(day.dateString);
  }, []);

  const data = rawData?.data[0];
  const timeSessions = data?.clock_entries || [];
  const totalTimeSpent = data?.total_time_spent;

  if (isError) {
    return <ErrorContainer />;
  }

  function onRefresh() {
    refetch();
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        <CalendarPicker
          today={today}
          selectedDay={selectedDay}
          onPress={handlePress}
        />
        <TimeDetail
          selectedDate={selectedDay}
          data={timeSessions}
          isLoading={isLoading}
          totalTimeSpent={totalTimeSpent}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: COLORS.BG_BASE,
  },
  scrollView: {gap: 30, paddingBottom: 30},
});
