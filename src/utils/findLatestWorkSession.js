export function findLatestSession(sessions) {
  if (sessions?.length === 0) return null;

  return sessions?.reduce((latest, session) => {
    return new Date(session.started_at) > new Date(latest.started_at)
      ? session
      : latest;
  }, sessions[0]);
}
