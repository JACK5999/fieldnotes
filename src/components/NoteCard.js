// One note in the list
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Card, Chip, Text } from 'react-native-paper';

export default function NoteCard({ note, photo, onPress }) {
  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Title
        title={note.title}
        titleNumberOfLines={2}
        left={(p) => (photo ? <Avatar.Image {...p} source={{ uri: photo }} /> : <Avatar.Icon {...p} icon="note-text" />)}
      />
      <Card.Content>
        <Text numberOfLines={2} style={{ opacity: 0.8 }}>{note.body}</Text>
        <View style={styles.tags}>
          {note.isLocal && <Chip compact icon="cellphone" style={styles.chip}>new</Chip>}
          {(note.tags || []).slice(0, 3).map((t) => (
            <Chip key={t} compact style={styles.chip}>{t}</Chip>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 12, marginBottom: 10 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  chip: { marginRight: 6, marginTop: 4 },
});
