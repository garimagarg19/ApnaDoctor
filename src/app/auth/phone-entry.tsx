import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { sendOtp } from '../../api/authApi';

export default function PhoneEntryScreen() {
   const router = useRouter();
   const { intendedRole } = useLocalSearchParams<{ intendedRole?: string }>();

   const [phoneNumber, setPhoneNumber] = useState('');
   const [error, setError] = useState('');
   const [isSubmitting, setIsSubmitting] = useState(false);

   async function handleSendOtp() {
      if (phoneNumber.length !== 10) {
         setError('Enter a valid 10-digit phone number');
         return;
      }
      setError('');
      setIsSubmitting(true);
      try {
         await sendOtp(phoneNumber);
         router.push({ pathname: '/auth/otp-verification', params: { phoneNumber, intendedRole } });
      } catch (e) {
         setError('Could not send OTP. Try again.');
      } finally {
         setIsSubmitting(false);
      }
   }

   return (
      <View style={styles.container}>
         <Text style={styles.title}>Enter your phone number</Text>
         <TextInput
            style={styles.input}
            keyboardType="number-pad"
            maxLength={10}
            placeholder="9876543210"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
         />
         {!!error && <Text style={styles.error}>{error}</Text>}

         <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={isSubmitting}>
            {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send OTP</Text>}
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
   title: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 8 },
   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 14, fontSize: 16, textAlign: 'center' },
   error: { color: '#dc2626', textAlign: 'center' },
   button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
   buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
