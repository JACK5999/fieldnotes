// Screen 2 (tab): Notes list - GET /posts. Shake the phone to refresh (accelerometer).
import React, { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { ActivityIndicator, FAB, Searchbar, Snackbar, Text, useTheme } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import useShake from '../hooks/useShake';
import NoteCard from '../components/NoteCard';

export default function NotesScreen({ navigation }) {
  const { notes, loading, error, loadNotes, photos, settings } = useApp();
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const theme = useTheme();
  const focused = useIsFocused(); // only react to shakes while this screen is visible

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  useShake(() => {
    setToast('Shake detected - refreshing...');
    loadNotes();
  }, settings.shakeToRefresh && focused);

  const filtered = notes.filter(
    (n) => n.title.toLowerCase().includes(query.toLowerCase()) || n.body.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <NoteCard note={item} photo={photos[item.id]} onPress={() => navigation.navigate('NoteDetails', { id: item.id })} />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar placeholder="Search notes" value={query} onChangeText={setQuery} style={styles.search} />
      <Text style={{ marginLeft: 16 }}>{filtered.length} notes</Text>
      {loading && notes.length === 0 ? (
        <ActivityIndicator style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 96 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={loadNotes} />}
          ListEmptyComponent={<Text style={styles.empty}>{error || 'No notes found'}</Text>}
        />
      )}
      <FAB icon="plus" label="New" style={styles.fab} onPress={() => navigation.navigate('CreateNote')} />
      <Snackbar visible={!!toast || !!error} onDismiss={() => setToast('')} duration={2000}>
        {toast || error}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: { margin: 12 },
  empty: { textAlign: 'center', marginTop: 40, opacity: 0.6 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
