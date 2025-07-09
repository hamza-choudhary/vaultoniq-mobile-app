import {
  ErrorContainer,
  LoadingSpinner,
  RefreshController,
} from '@common/components';
import {useAuth} from '@common/hooks';
import {COLORS, FONT_SIZE, FONTS} from '@constants';
import {API_ENDPOINTS, QUERY_KEYS, useGetQuery} from '@services';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {InfoLabel} from './components/InfoLabel';

export default function Profile() {
  const {userId} = useAuth();
  const {isLoading, isError, data, isRefetching, refetch} = useGetQuery(
    QUERY_KEYS.GET_USER(userId),
    API_ENDPOINTS.GET_USER(userId),
  );

  function onRefresh() {
    refetch();
  }

  if (isError) {
    return <ErrorContainer />;
  }

  const {
    username = '',
    first_name = '',
    last_name = '',
    email = '',
  } = data?.data || {};

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshController refreshing={isRefetching} onRefresh={onRefresh} />
        }>
        <Text style={styles.title}>{`${first_name} ${last_name}`}</Text>
        <View style={styles.profileContainer}>
          <InfoLabel label="username" data={username} />
          <InfoLabel label="email" data={email} />
        </View>
        <LoadingSpinner isLoading={isLoading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: COLORS.BG_BASE},
  container: {flex: 1, padding: 10},
  title: {
    marginTop: 20,
    color: COLORS.WHITE,
    textAlign: 'center',
    fontFamily: FONTS.FONT_600,
    fontSize: FONT_SIZE.XL,
  },
  profileContainer: {
    marginTop: 20,
  },
});
