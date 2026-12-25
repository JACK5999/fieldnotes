// Shared form used by CreateNote (POST) and EditNote (PUT)
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, HelperText, IconButton, TextInput, useTheme } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '../context/AppContext';

export default function NoteForm({ initial = {}, initialPhoto = null, submitLabel, onSubmit, navigation }) {
  const theme = useTheme();
  const { draftPhoto, setDraftPhoto } = useApp();
  const [title, setTitle] = useState(initial.title || '');
  const [body, setBody] = useState(initial.body || '');
  const [tags, setTags] = useState((initial.tags || []).join(', '));
  const [photo, setPhoto] = useState(initialPhoto);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // clear any old draft photo when the form opens
  useEffect(() => {
    setDraftPhoto(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // when we come back from the Camera screen, pick up the new photo
  useFocusEffect(
    React.useCallback(() => {
      if (draftPhoto) {
        setPhoto(draftPhoto);
        setDraftPhoto(null);
      }
    }, [draftPhoto, setDraftPhoto])
  );

  const titleError = title.trim().length > 0 && title.trim().length < 3;

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      await onSubmit({
        title: title.trim(),
        body: body.trim(),
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        photo,
      });
    } catch (e) {
      setError(e?.message || 'Could not save');
      setBusy(false);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TextInput label="Title" mode="outlined" value={title} onChangeText={setTitle} error={titleError} />
      <HelperText type="error" visible={titleError}>Title must have at least 3 characters</HelperText>
      <TextInput label="Note" mode="outlined" value={body} onChangeText={setBody} multiline numberOfLines={6} style={styles.body} />
      <HelperText type="info">{body.length} characters</HelperText>
      <TextInput label="Tags (comma separated)" mode="outlined" value={tags} onChangeText={setTags} autoCapitalize="none" style={styles.field} />

      {photo ? (
        <View>
          <Image source={{ uri: photo }} style={styles.photo} />
          <IconButton icon="close" mode="contained" style={styles.remove} onPress={() => setPhoto(null)} />
        </View>
      ) : null}
      <Button icon="camera" mode="outlined" style={styles.field} onPress={() => navigation.navigate('Camera')}>
        {photo ? 'Retake photo' : 'Add photo from camera'}
      </Button>

      <HelperText type="error" visible={!!error}>{error}</HelperText>
      <Button mode="contained" onPress={submit} loading={busy} disabled={busy || title.trim().length < 3 || !body.trim()}>
        {submitLabel}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  body: { minHeight: 140 },
  field: { marginTop: 12 },
  photo: { width: '100%', height: 200, borderRadius: 12, marginTop: 12 },
  remove: { position: 'absolute', top: 16, right: 4 },
});
