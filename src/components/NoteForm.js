// Shared form used by CreateNote (POST) and EditNote (PUT)
import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, HelperText, TextInput, useTheme } from 'react-native-paper';

export default function NoteForm({ initial = {}, submitLabel, onSubmit }) {
  const theme = useTheme();
  const [title, setTitle] = useState(initial.title || '');
  const [body, setBody] = useState(initial.body || '');
  const [tags, setTags] = useState((initial.tags || []).join(', '));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const titleError = title.trim().length > 0 && title.trim().length < 3;

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      await onSubmit({
        title: title.trim(),
        body: body.trim(),
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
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
      <TextInput label="Tags (comma separated)" mode="outlined" value={tags} onChangeText={setTags} autoCapitalize="none" style={styles.field} />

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
});
