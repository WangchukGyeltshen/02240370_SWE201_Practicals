import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>01 - Home</Text>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.body}>Welcome to my practical 1 app.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Contact')}>
        <Text style={styles.buttonText}>Contact</Text>
      </TouchableOpacity>
    </View>
  );
}

function ContactScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>02 - CONTACT</Text>
      <Text style={styles.title}>Get In Touch</Text>
      <Text style={styles.body}>Hello Again</Text>
      <TouchableOpacity style={styles.ghostButton} onPress={() => navigation.goBack()}>
        <Text style={styles.ghostButtonText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 36,
    backgroundColor: '#0e0e0e',
  },
  label: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#555',
    marginBottom: 12,
    textAlign: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '300',
    color: '#f0f0f0',
    marginBottom: 24,
    textAlign: 'center',
  },
  body: {
    fontSize: 15,
    color: '#888',
    lineHeight: 24,
    marginBottom: 36,
    textAlign: 'center',
  },
  button: {
    borderWidth: 0.5,
    borderColor: '#333',
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#f0f0f0',
    fontSize: 14,
  },
  ghostButton: {
    marginTop: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ghostButtonText: {
    color: '#555',
    fontSize: 14,
    letterSpacing: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});