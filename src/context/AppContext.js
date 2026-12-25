// Global app state: logged-in user, notes list, settings and the photo
// waiting to be attached to a note (taken on the Camera screen).

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as API from '../api/client';

const AppContext = createContext(null);
const SETTINGS_KEY = 'fieldnotes.settings';

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [draftPhoto, setDraftPhoto] = useState(null);
  const [photos, setPhotos] = useState({}); // noteId -> photo uri (kept on the device)
  const [settings, setSettings] = useState({ darkMode: false, shakeToRefresh: true });

  // Load saved settings once
  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY)
      .then((raw) => raw && setSettings((s) => ({ ...s, ...JSON.parse(raw) })))
      .catch(() => {});
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const signIn = useCallback(async (username, password) => {
    const data = await API.login(username, password); // POST
    setUser(data);
    return data;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setNotes([]);
  }, []);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const remote = await API.getNotes(); // GET
      setNotes((prev) => {
        // DummyJSON does not save changes, so keep the notes created or edited on this phone
        const local = prev.filter((n) => n.isLocal);
        const edited = new Map(prev.filter((n) => n.isEdited).map((n) => [n.id, n]));
        return [...local, ...remote.map((n) => edited.get(n.id) || n)];
      });
    } catch (e) {
      setError(API.errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, []);

  const addNote = useCallback(
    async ({ title, body, tags, photo }) => {
      const created = await API.createNote({ title, body, tags, userId: user?.id ?? 1 }); // POST
      // DummyJSON always returns the same id for new posts, so make it unique locally
      const note = { ...created, id: `local-${Date.now()}`, serverId: created.id, isLocal: true, reactions: { likes: 0, dislikes: 0 }, views: 0 };
      setNotes((prev) => [note, ...prev]);
      if (photo) setPhotos((p) => ({ ...p, [note.id]: photo }));
      return note;
    },
    [user]
  );

  const editNote = useCallback(async (id, { title, body, tags, photo }) => {
    const existing = notes.find((n) => n.id === id);
    let updated = { ...existing, title, body, tags };
    if (!existing?.isLocal) {
      const res = await API.updateNote(id, { title, body, tags }); // PUT
      updated = { ...existing, ...res, isEdited: true };
    } else {
      // Notes created on this device do not exist on the server; send the PUT
      // to the id the server gave us so the request is still made, and ignore a 404.
      try {
        await API.updateNote(existing.serverId, { title, body, tags });
      } catch (_) {}
    }
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    if (photo !== undefined) setPhotos((p) => ({ ...p, [id]: photo }));
    return updated;
  }, [notes]);

  const value = {
    user, signIn, signOut,
    notes, loading, error, loadNotes, addNote, editNote,
    photos, draftPhoto, setDraftPhoto,
    settings, updateSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
