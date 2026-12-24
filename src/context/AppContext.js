// Placeholder - will be replaced by the real global state
import React from 'react';

const value = {
  user: { id: 1, firstName: 'Demo', lastName: 'User', email: 'demo@example.com' },
  settings: { darkMode: false, shakeToRefresh: false },
  notes: [], photos: {}, loading: false, error: null, draftPhoto: null,
  signIn: () => {}, signOut: () => {}, loadNotes: () => {}, addNote: () => {}, editNote: () => {},
  setDraftPhoto: () => {}, updateSettings: () => {},
};

export function AppProvider({ children }) {
  return children;
}

export function useApp() {
  return value;
}
