import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function PatientDashboardScreen() {
   const router = useRouter();
   const { signOut } = useAuth();

   async function handleSignOut() {
      await signOut();
      router.replace('/');
   }

   return (
      <View style={styles.container}>
         <Text style={styles.title}>Patient Dashboard</Text>
         <Text style={styles.subtitle}>Book appointments, view records, chat with doctors — build this out next.</Text>
         <TouchableOpacity onPress={handleSignOut}>
            <Text style={styles.signOut}>Sign out</Text>
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
   title: { fontSize: 22, fontWeight: '700' },
   subtitle: { fontSize: 14, color: '#666', textAlign: 'center' },
   signOut: { color: '#dc2626', marginTop: 16 },
});
