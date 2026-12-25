// Screen 5 (stack): Edit note - PUT /posts/:id
import React from 'react';
import { Text } from 'react-native-paper';
import NoteForm from '../components/NoteForm';
import { useApp } from '../context/AppContext';
import { errorMessage } from '../api/client';

export default function EditNoteScreen({ route, navigation }) {
  const { id } = route.params;
  const { notes, photos, editNote } = useApp();
  const note = notes.find((n) => n.id === id);

  if (!note) return <Text style={{ margin: 16 }}>Note not found</Text>;

  const onSubmit = async (values) => {
    try {
      await editNote(id, values);
      navigation.goBack();
    } catch (e) {
      throw new Error(errorMessage(e));
    }
  };

  return (
    <NoteForm
      initial={note}
      initialPhoto={photos[id] || null}
      submitLabel="Update note"
      onSubmit={onSubmit}
      navigation={navigation}
    />
  );
}
