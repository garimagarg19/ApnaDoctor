import React, { useState, useRef, useEffect } from 'react';
import {
   View, Text, TextInput, TouchableOpacity,
   StyleSheet, SafeAreaView, Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const STATIC_PHONE = '9813925952';
const STATIC_OTP = '1234';

export default function OTPScreen() {
   const router = useRouter();
   const { phone, role } = useLocalSearchParams();

   const [otp, setOtp] = useState(['', '', '', '']);
   const [error, setError] = useState('');
   const [timer, setTimer] = useState(30);
   const [canResend, setCanResend] = useState(false);
   const inputs = useRef([]);

   useEffect(() => {
      if (timer === 0) { setCanResend(true); return; }
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
   }, [timer]);

   const handleChange = (val, idx) => {
      if (!/^\d*$/.test(val)) return;
      const next = [...otp];
      next[idx] = val;
      setOtp(next);
      setError('');
      if (val && idx < 3) inputs.current[idx + 1].focus();
   };

   const handleBackspace = (e, idx) => {
      if (e.nativeEvent.key === 'Backspace' && !otp[idx] && idx > 0) {
         inputs.current[idx - 1].focus();
      }
   };

   const handleVerify = () => {
      const enteredOtp = otp.join('');
      if (enteredOtp.length < 4) {
         setError('Please enter 4-digit OTP');
         return;
      }
      if (phone !== STATIC_PHONE) {
         setError('Mobile number not registered');
         return;
      }
      if (enteredOtp !== STATIC_OTP) {
         setError('Invalid OTP. Please try again.');
         setOtp(['', '', '', '']);
         inputs.current[0].focus();
         return;
      }
      // Navigate based on role
      if (role === 'doctor') {
         router.replace('/doctor/dashboard');
      } else {
         router.replace('/patient/dashboard');
      }
   };

   const handleResend = () => {
      setTimer(30);
      setCanResend(false);
      setOtp(['', '', '', '']);
      setError('');
      Alert.alert('OTP Sent', `OTP sent to +91 ${phone}`);
   };

   return (
      <SafeAreaView style={styles.container}>
         <View style={styles.inner}>
            <View style={styles.card}>
               <Text style={styles.title}>verify OTP</Text>
               <Text style={styles.subtitle}>
                  Enter the 4-digit OTP sent to
               </Text>
               <Text style={styles.phone}>+91 {phone}</Text>

               {/* OTP Boxes */}
               <View style={styles.otpRow}>
                  {otp.map((digit, idx) => (
                     <TextInput
                        key={idx}
                        ref={r => inputs.current[idx] = r}
                        style={[
                           styles.otpBox,
                           digit ? styles.otpBoxFilled : null,
                           error ? styles.otpBoxError : null,
                        ]}
                        value={digit}
                        onChangeText={v => handleChange(v, idx)}
                        onKeyPress={e => handleBackspace(e, idx)}
                        keyboardType="number-pad"
                        maxLength={1}
                        textAlign="center"
                        autoFocus={idx === 0}
                     />
                  ))}
               </View>

               {error ? <Text style={styles.error}>{error}</Text> : null}

               {/* Resend */}
               <View style={styles.resendRow}>
                  {canResend ? (
                     <TouchableOpacity onPress={handleResend}>
                        <Text style={styles.resendLink}>Resend OTP</Text>
                     </TouchableOpacity>
                  ) : (
                     <Text style={styles.resendTimer}>
                        Resend OTP in{' '}
                        <Text style={styles.timerNum}>00:{String(timer).padStart(2, '0')}</Text>
                     </Text>
                  )}
               </View>

               {/* Verify Button */}
               <TouchableOpacity style={styles.verifyBtn} onPress={handleVerify}>
                  <Text style={styles.verifyText}>Verify & Proceed</Text>
               </TouchableOpacity>

               {/* Back */}
               <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                  <Text style={styles.backText}>Change mobile number</Text>
               </TouchableOpacity>
            </View>
         </View>
      </SafeAreaView>
   );
}

const TEAL = '#1A7E8A';

const styles = StyleSheet.create({
   container: { flex: 1, backgroundColor: '#f0f0f0' },
   inner: { flex: 1, justifyContent: 'center', padding: 20 },
   card: { backgroundColor: '#fff', borderRadius: 16, padding: 28 },
   title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 8 },
   subtitle: { fontSize: 15, color: '#777', marginBottom: 2 },
   phone: { fontSize: 16, fontWeight: '600', color: TEAL, marginBottom: 28 },
   otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
   otpBox: {
      width: 58, height: 58, borderRadius: 12,
      borderWidth: 1.5, borderColor: '#ddd',
      fontSize: 24, fontWeight: 'bold', color: '#1a1a1a',
      backgroundColor: '#fafafa',
   },
   otpBoxFilled: { borderColor: TEAL, backgroundColor: '#E8F5F7' },
   otpBoxError: { borderColor: '#E24B4A', backgroundColor: '#FCEBEB' },
   error: {
      color: '#E24B4A', fontSize: 13,
      textAlign: 'center', marginBottom: 10,
   },
   resendRow: { alignItems: 'center', marginBottom: 24 },
   resendTimer: { fontSize: 13, color: '#999' },
   timerNum: { color: TEAL, fontWeight: '600' },
   resendLink: { fontSize: 13, color: TEAL, fontWeight: '600' },
   verifyBtn: {
      backgroundColor: TEAL, borderRadius: 12,
      paddingVertical: 16, alignItems: 'center', marginBottom: 14,
   },
   verifyText: { color: '#fff', fontSize: 16, fontWeight: '600' },
   backBtn: { alignItems: 'center' },
   backText: { color: '#999', fontSize: 13 },
});
