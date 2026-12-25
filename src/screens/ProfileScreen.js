// Screen 8 (tab): Profile - GET /users/:id
import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Avatar, Button, Card, List, Text, useTheme } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { getUser, errorMessage } from '../api/client';

export default function ProfileScreen() {
  const { user, notes, signOut } = useApp();
  const theme = useTheme();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setProfile(await getUser(user.id));
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    load();
  }, [load]);

  const p = profile || user;
  const myNotes = notes.filter((n) => n.isLocal).length;

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
    >
      <View style={styles.header}>
        {p.image ? <Avatar.Image size={96} source={{ uri: p.image }} /> : <Avatar.Icon size={96} icon="account" />}
        <Text variant="headlineSmall" style={styles.name}>{p.firstName} {p.lastName}</Text>
        <Text style={{ opacity: 0.7 }}>@{p.username}</Text>
      </View>

      {loading && !profile ? <ActivityIndicator /> : null}
      {error ? <Text style={{ color: theme.colors.error }}>{error}</Text> : null}

      <Card style={styles.card}>
        <List.Item title="Email" description={p.email} left={(l) => <List.Icon {...l} icon="email-outline" />} />
        {profile?.age && <List.Item title="Age" description={String(profile.age)} />}
        {profile?.phone && <List.Item title="Phone" description={profile.phone} left={(l) => <List.Icon {...l} icon="phone-outline" />} />}
        {profile?.address && (
          <List.Item title="City" description={`${profile.address.city}, ${profile.address.country}`} left={(l) => <List.Icon {...l} icon="map-marker-outline" />} />
        )}
        {profile?.company && (
          <List.Item title="Company" description={`${profile.company.title} at ${profile.company.name}`} left={(l) => <List.Icon {...l} icon="briefcase-outline" />} />
        )}
        <List.Item title="Notes created on this phone" description={String(myNotes)} left={(l) => <List.Icon {...l} icon="note-plus-outline" />} />
      </Card>

      <Button mode="outlined" icon="logout" onPress={signOut} style={styles.card}>Log out</Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { alignItems: 'center', marginBottom: 16 },
  name: { marginTop: 12, fontWeight: 'bold' },
  card: { marginTop: 12 },
});
