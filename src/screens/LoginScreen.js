// Placeholder - will be replaced by a team member
import React from 'react';
import { Button } from 'react-native-paper';
import { useApp } from '../context/AppContext';

export default function LoginScreen() {
  const { signIn } = useApp();
  return <Button mode="contained" style={{ margin: 48 }} onPress={() => signIn('emilys', 'emilyspass')}>Log in</Button>;
}
