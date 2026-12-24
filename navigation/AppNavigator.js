// Navigation type 1: Native STACK navigator (screens pushed on top of each other)
// Navigation type 2: BOTTOM TAB navigator (switching between main sections)
// Navigation type 3: DRAWER navigator (side menu, swipe from the left edge)
// Structure: Stack -> Drawer -> Tabs

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';
import { useApp } from '../context/AppContext';

import LoginScreen from '../screens/LoginScreen';
import NotesScreen from '../screens/NotesScreen';
import SensorsScreen from '../screens/SensorsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NoteDetailsScreen from '../screens/NoteDetailsScreen';
import CreateNoteScreen from '../screens/CreateNoteScreen';
import EditNoteScreen from '../screens/EditNoteScreen';
import CameraScreen from '../screens/CameraScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const TAB_ICONS = {
  Notes: 'note-text-outline',
  Sensors: 'axis-arrow',
  Profile: 'account-circle-outline',
  Settings: 'cog-outline',
};

function MainTabs() {
  const theme = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name={TAB_ICONS[route.name]} color={color} size={size} />
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: { backgroundColor: theme.colors.surface },
        headerShown: false, // the drawer shows the header (with the menu button)
      })}
    >
      <Tab.Screen name="Notes" component={NotesScreen} />
      <Tab.Screen name="Sensors" component={SensorsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// Custom drawer content: user info at the top, menu items, log out at the bottom
function DrawerContent(props) {
  const { user, signOut } = useApp();
  const theme = useTheme();
  return (
    <DrawerContentScrollView {...props}>
      <View style={{ padding: 16, alignItems: 'flex-start' }}>
        {user?.image ? <Avatar.Image size={64} source={{ uri: user.image }} /> : <Avatar.Icon size={64} icon="account" />}
        <Text variant="titleMedium" style={{ marginTop: 8 }}>{user?.firstName} {user?.lastName}</Text>
        <Text variant="bodySmall" style={{ opacity: 0.7 }}>{user?.email}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Log out"
        labelStyle={{ color: theme.colors.error }}
        icon={({ size }) => <MaterialCommunityIcons name="logout" size={size} color={theme.colors.error} />}
        onPress={signOut}
      />
    </DrawerContentScrollView>
  );
}

function MainDrawer() {
  const theme = useTheme();
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.onSurface,
        drawerActiveTintColor: theme.colors.primary,
        drawerStyle: { backgroundColor: theme.colors.surface },
        drawerInactiveTintColor: theme.colors.onSurface,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={MainTabs}
        options={({ route }) => ({
          // show the name of the selected tab in the header
          title: getFocusedRouteNameFromRoute(route) ?? 'Notes',
          drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="home-outline" color={color} size={size} />,
        })}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{ drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="information-outline" color={color} size={size} /> }}
      />
    </Drawer.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useApp();
  const theme = useTheme();
  const headerOptions = {
    headerStyle: { backgroundColor: theme.colors.surface },
    headerTintColor: theme.colors.onSurface,
  };

  return (
    <Stack.Navigator screenOptions={headerOptions}>
      {!user ? (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainDrawer} options={{ headerShown: false }} />
          <Stack.Screen name="NoteDetails" component={NoteDetailsScreen} options={{ title: 'Note' }} />
          <Stack.Screen name="CreateNote" component={CreateNoteScreen} options={{ title: 'New note' }} />
          <Stack.Screen name="EditNote" component={EditNoteScreen} options={{ title: 'Edit note' }} />
          <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'Take a photo' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
