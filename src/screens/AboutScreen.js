// Screen 10 (drawer): About - shows how the app meets the project requirements
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, List, Text, useTheme } from 'react-native-paper';

const ITEMS = [
  ['monitor-cellphone', '10 screens', 'Login, Notes, Sensors, Profile, Settings, Note details, New note, Edit note, Camera, About'],
  ['api', 'API: GET, POST, PUT', 'DummyJSON REST API via axios'],
  ['sitemap-outline', 'Three navigation types', 'Stack navigator + bottom tabs + side drawer menu'],
  ['palette-outline', 'UI framework', 'React Native Paper (Material Design 3)'],
  ['camera-outline', 'Sensor 1: camera', 'Attach photos to notes'],
  ['axis-arrow', 'Sensor 2: accelerometer', 'Shake to refresh + spirit level'],
];

export default function AboutScreen() {
  const theme = useTheme();
  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }} contentContainerStyle={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>FieldNotes 1.0</Text>
      <Text style={styles.text}>
        A note-taking app built with React Native and Expo for the Mobile Applications course at Kielce University of Technology.
      </Text>
      <Card>
        {ITEMS.map(([icon, title, desc]) => (
          <List.Item key={title} title={title} description={desc} descriptionNumberOfLines={3} left={(p) => <List.Icon {...p} icon={icon} />} />
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontWeight: 'bold' },
  text: { marginVertical: 12, opacity: 0.8 },
});
