import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { verifyOtp } from '../../api/authApi';
import { useAuth } from '../../context/AuthContext';

export default function OtpVerificationScreen() {
   const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
   const router = useRouter();
   const { signIn } = useAuth();

   const [otp, setOtp] = useState('');
   const [error, setError] = useState('');
   const [isSubmitting, setIsSubmitting] = useState(false);

   async function handleVerify() {
      setError('');
      setIsSubmitting(true);
      try {
         const result = await verifyOtp(phoneNumber, otp);
         await signIn({
            token: result.token,
            role: result.role,
            doctorStatus: result.doctorStatus,
            profileComplete: result.profileComplete,
         });
         // Bounce back through "/" so index.tsx re-evaluates auth state and redirects.
         router.replace('/');
      } catch (e) {
         setError('Incorrect OTP. Please try again.');
      } finally {
         setIsSubmitting(false);
      }
   }

   return (
      <View style={styles.container}>
         <Text style={styles.title}>Enter the OTP sent to</Text>
         <Text style={styles.phone}>{phoneNumber}</Text>

         <TextInput
            style={styles.input}
            keyboardType="number-pad"
            maxLength={6}
            placeholder="1234"
            value={otp}
            onChangeText={setOtp}
         />
         {!!error && <Text style={styles.error}>{error}</Text>}

         <TouchableOpacity style={styles.button} onPress={handleVerify} disabled={isSubmitting}>
            {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Verify</Text>}
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
   title: { fontSize: 18, textAlign: 'center' },
   phone: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 14, fontSize: 16, textAlign: 'center' },
   error: { color: '#dc2626', textAlign: 'center' },
   button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
   buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
