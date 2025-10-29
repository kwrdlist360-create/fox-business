import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import * as Linking from 'expo-linking';

export default function App() {
  const [userId, setUserId] = useState('guest');
  const backendBase = 'https://fox-business-backend.herokuapp.com'; // set after deploying backend

  const handleInstall = () => {
    const url = `${backendBase}/pe-app.mobileconfig?user=${encodeURIComponent(userId)}`;
    Linking.openURL(url).catch(err => Alert.alert('Error', err.message));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fox Business</Text>
      <Text style={styles.label}>User ID</Text>
      <TextInput style={styles.input} value={userId} onChangeText={setUserId} />
      <View style={{marginTop:12}}>
        <Button title="Get .mobileconfig (Open)" onPress={handleInstall} />
      </View>
      <Text style={styles.note}>Note: On iOS this will prompt to install the configuration profile.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16 },
  label: { alignSelf: 'flex-start', marginLeft: 4 },
  input: { width: '100%', borderColor: '#ccc', borderWidth: 1, padding: 8, borderRadius: 6, marginTop: 6 },
  note: { marginTop: 12, color: '#666' }
});
