import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { completePatientProfile } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

// Fields here match the Patient Module section of the scope doc:
// profile, medical history, blood group, allergies, current medications,
// emergency contacts. Family member management is a separate, richer screen
// you can add later (it needs its own add/edit list, not a single text field).
export default function PatientProfileSetupScreen() {
   const router = useRouter();
   const { setPatientProfileComplete } = useAuth();

   const [form, setForm] = useState({
      name: '',
      age: '',
      gender: '',
      bloodGroup: '',
      allergies: '',
      currentMedications: '',
      emergencyContact: '',
   });
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [error, setError] = useState('');

   function update(field: string, value: string) {
      setForm((prev) => ({ ...prev, [field]: value }));
   }

   async function handleSubmit() {
      if (!form.name || !form.age || !form.gender) {
         setError('Please fill in name, age, and gender');
         return;
      }
      setError('');
      setIsSubmitting(true);
      try {
         await completePatientProfile(form);
         await setPatientProfileComplete();
         router.replace('/');
      } catch (e) {
         setError('Could not save profile. Please try again.');
      } finally {
         setIsSubmitting(false);
      }
   }

   return (
      <ScrollView contentContainerStyle={styles.container}>
         <Text style={styles.title}>Set Up Your Profile</Text>

         <TextInput style={styles.input} placeholder="Full Name" value={form.name} onChangeText={(v) => update('name', v)} />
         <TextInput style={styles.input} placeholder="Age" keyboardType="number-pad" value={form.age} onChangeText={(v) => update('age', v)} />
         <TextInput style={styles.input} placeholder="Gender" value={form.gender} onChangeText={(v) => update('gender', v)} />
         <TextInput style={styles.input} placeholder="Blood Group (e.g. O+)" value={form.bloodGroup} onChangeText={(v) => update('bloodGroup', v)} />
         <TextInput style={styles.input} placeholder="Allergies (if any)" value={form.allergies} onChangeText={(v) => update('allergies', v)} />
         <TextInput style={styles.input} placeholder="Current Medications (if any)" value={form.currentMedications} onChangeText={(v) => update('currentMedications', v)} />
         <TextInput style={styles.input} placeholder="Emergency Contact Number" keyboardType="number-pad" value={form.emergencyContact} onChangeText={(v) => update('emergencyContact', v)} />

         {!!error && <Text style={styles.error}>{error}</Text>}

         <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Continue</Text>}
         </TouchableOpacity>
      </ScrollView>
   );
}

const styles = StyleSheet.create({
   container: { padding: 24, gap: 14, flexGrow: 1, justifyContent: 'center' },
   title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 14, fontSize: 16 },
   error: { color: '#dc2626', textAlign: 'center' },
   button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
   buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
