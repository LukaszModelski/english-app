import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';

export default function TestView() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    // In a real app, use the actual IP of your machine or localhost mapping
    // mapped for Android Emulator (10.0.2.2) or iOS Simulator (localhost)
    fetch('http://localhost:3001/test') 
      .then((resp) => resp.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setMessage('Error calling backend: ' + err.message));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>English App Test View</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: '#333',
  },
});
