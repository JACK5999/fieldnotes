// Screen 1: Login - sends a POST request to /auth/login
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text, TextInput, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { errorMessage } from '../api/client';

export default function LoginScreen() {
  const { signIn } = useApp();
  const theme = useTheme();
  // Demo account provided by DummyJSON
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [hidden, setHidden] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onLogin = async () => {
    setBusy(true);
    setError('');
    try {
      await signIn(username.trim(), password);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <MaterialCommunityIcons name="notebook-edit-outline" size={72} color={theme.colors.primary} />
        <Text variant="headlineLarge" style={styles.title}>FieldNotes</Text>
        <Text variant="bodyMedium" style={{ opacity: 0.7 }}>Notes with photos, shake to refresh</Text>
      </View>

      <TextInput label="Username" mode="outlined" value={username} onChangeText={setUsername} autoCapitalize="none" style={styles.input} />
      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={hidden}
        right={<TextInput.Icon icon={hidden ? 'eye' : 'eye-off'} onPress={() => setHidden(!hidden)} />}
        style={styles.input}
      />
      <HelperText type="error" visible={!!error}>{error}</HelperText>

      <Button mode="contained" onPress={onLogin} loading={busy} disabled={busy || !username || !password} style={styles.button}>
        Log in
      </Button>
      <Text variant="bodySmall" style={styles.hint}>Demo account: emilys / emilyspass</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 32 },
  title: { fontWeight: 'bold', marginTop: 8 },
  input: { marginBottom: 12 },
  button: { marginTop: 4, paddingVertical: 4 },
  hint: { textAlign: 'center', marginTop: 16, opacity: 0.6 },
});
