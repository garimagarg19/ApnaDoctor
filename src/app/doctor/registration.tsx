import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { submitDoctorRegistration } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

export default function DoctorRegistrationScreen() {
  const router = useRouter();
  const { setDoctorRegistered } = useAuth();

  const [form, setForm] = useState({
    name: '',
    qualification: '',
    experienceYears: '',
    specialization: '',
    consultationFee: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit() {
    if (!form.name || !form.qualification || !form.specialization) {
      setError('Please fill in all required fields');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await submitDoctorRegistration(form);
      await setDoctorRegistered();
      router.replace('/');
    } catch (e) {
      setError('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Doctor Registration</Text>

      <TextInput style={styles.input} placeholder="Full Name" value={form.name} onChangeText={(v) => update('name', v)} />
      <TextInput style={styles.input} placeholder="Qualification (e.g. MBBS, MD)" value={form.qualification} onChangeText={(v) => update('qualification', v)} />
      <TextInput style={styles.input} placeholder="Years of Experience" keyboardType="number-pad" value={form.experienceYears} onChangeText={(v) => update('experienceYears', v)} />
      <TextInput style={styles.input} placeholder="Specialization" value={form.specialization} onChangeText={(v) => update('specialization', v)} />
      <TextInput style={styles.input} placeholder="Consultation Fee (₹)" keyboardType="number-pad" value={form.consultationFee} onChangeText={(v) => update('consultationFee', v)} />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isSubmitting}>
        {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit for Verification</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 14, flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 14, fontSize: 16 },
  error: { color: '#dc2626', textAlign: 'center' },
  button: { backgroundColor: '#059669', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
