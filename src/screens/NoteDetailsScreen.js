// Screen 3 (stack): Note details - GET /posts/:id for notes that exist on the server
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Chip, Divider, Text, useTheme } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { getNote, errorMessage } from '../api/client';

export default function NoteDetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const { notes, photos } = useApp();
  const theme = useTheme();
  const localCopy = notes.find((n) => n.id === id);
  const [note, setNote] = useState(localCopy);
  const [loading, setLoading] = useState(!localCopy);
  const [error, setError] = useState('');

  // keep in sync after an edit
  useEffect(() => {
    if (localCopy) setNote(localCopy);
  }, [localCopy]);

  // fetch fresh data from the API (skip notes created on this device)
  useEffect(() => {
    if (localCopy?.isLocal) return;
    getNote(id)
      .then((remote) => setNote((prev) => ({ ...remote, ...(prev || {}) })))
      .catch((e) => !localCopy && setError(errorMessage(e)))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (!note) return <Text style={{ margin: 16 }}>{error || 'Note not found'}</Text>;

  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }} contentContainerStyle={styles.container}>
      {photos[id] && <Image source={{ uri: photos[id] }} style={styles.photo} />}
      <Text variant="headlineSmall" style={styles.title}>{note.title}</Text>
      <View style={styles.tags}>
        {(note.tags || []).map((t) => (
          <Chip key={t} compact style={styles.chip}>{t}</Chip>
        ))}
      </View>
      <Divider style={{ marginVertical: 12 }} />
      <Text variant="bodyLarge" style={{ lineHeight: 24 }}>{note.body}</Text>
      <Divider style={{ marginVertical: 12 }} />
      <View style={styles.stats}>
        <Chip icon="thumb-up-outline">{note.reactions?.likes ?? 0}</Chip>
        <Chip icon="thumb-down-outline">{note.reactions?.dislikes ?? 0}</Chip>
        <Chip icon="eye-outline">{note.views ?? 0}</Chip>
      </View>
      <Button mode="contained" icon="pencil" style={{ marginTop: 24 }} onPress={() => navigation.navigate('EditNote', { id })}>
        Edit note
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  photo: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16 },
  title: { fontWeight: 'bold' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  chip: { marginRight: 6, marginTop: 4 },
  stats: { flexDirection: 'row', gap: 8 },
});
