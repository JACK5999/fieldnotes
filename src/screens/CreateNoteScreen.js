// Screen 4 (stack): Create note - POST /posts/add
import React from 'react';
import NoteForm from '../components/NoteForm';
import { useApp } from '../context/AppContext';
import { errorMessage } from '../api/client';

export default function CreateNoteScreen({ navigation }) {
  const { addNote } = useApp();

  const onSubmit = async (values) => {
    try {
      await addNote(values);
      navigation.goBack();
    } catch (e) {
      throw new Error(errorMessage(e));
    }
  };

  return <NoteForm submitLabel="Save note" onSubmit={onSubmit} navigation={navigation} />;
}
