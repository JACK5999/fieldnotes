// Screen 2 (tab): Notes list - GET /posts. Shake the phone to refresh (accelerometer).
import React, { useEffect } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Avatar, Card, Chip, FAB, Text, useTheme } from 'react-native-paper';
import { useApp } from '../context/AppContext';

export default function NotesScreen({ navigation }) {
  const { notes, loading, error, loadNotes, photos } = useApp();
  const theme = useTheme();

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const renderItem = ({ item }) => (
    <Card style={styles.card} onPress={() => navigation.navigate('NoteDetails', { id: item.id })}>
      <Card.Title
        title={item.title}
        titleNumberOfLines={2}
        left={(p) =>
          photos[item.id] ? <Avatar.Image {...p} source={{ uri: photos[item.id] }} /> : <Avatar.Icon {...p} icon="note-text" />
        }
      />
      <Card.Content>
        <Text numberOfLines={2} style={{ opacity: 0.8 }}>{item.body}</Text>
        <View style={styles.tags}>
          {item.isLocal && <Chip compact icon="cellphone" style={styles.chip}>new</Chip>}
          {(item.tags || []).slice(0, 3).map((t) => (
            <Chip key={t} compact style={styles.chip}>{t}</Chip>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {loading && notes.length === 0 ? (
        <ActivityIndicator style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 96 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={loadNotes} />}
          ListEmptyComponent={<Text style={styles.empty}>{error || 'No notes found'}</Text>}
        />
      )}
      <FAB icon="plus" label="New" style={styles.fab} onPress={() => navigation.navigate('CreateNote')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { marginHorizontal: 12, marginBottom: 10 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  chip: { marginRight: 6, marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, opacity: 0.6 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
