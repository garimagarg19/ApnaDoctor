import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { getDoctorStatus } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

export default function DoctorPendingScreen() {
  const router = useRouter();
  const { token, updateDoctorStatus, signOut } = useAuth();
  const [isChecking, setIsChecking] = useState(false);

  async function checkStatus() {
    setIsChecking(true);
    try {
      const { doctorStatus } = await getDoctorStatus(token);
      await updateDoctorStatus(doctorStatus);
      router.replace('/');
    } finally {
      setIsChecking(false);
    }
  }

  async function handleSignOut() {
    await signOut();
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⏳</Text>
      <Text style={styles.title}>Verification in Progress</Text>
      <Text style={styles.subtitle}>
        Our team is reviewing your documents and details. You'll be notified once approved —
        usually within 24-48 hours.
      </Text>

      <TouchableOpacity style={styles.button} onPress={checkStatus} disabled={isChecking}>
        {isChecking ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Check Status</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={handleSignOut}>
        <Text style={styles.signOut}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  icon: { fontSize: 48 },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: '#2563eb', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '600' },
  signOut: { color: '#dc2626', marginTop: 16 },
});
