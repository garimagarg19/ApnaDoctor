import React, { useState } from 'react';
import {
   View, Text, TextInput, TouchableOpacity,
   StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform
} from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
   const [role, setRole] = useState('doctor');
   const [phone, setPhone] = useState('');
   const router = useRouter();

   const handleNext = () => {
      if (phone.length < 10) return;
      router.push({ pathname: '/otp', params: { phone, role } });
   };

   return (
      <SafeAreaView style={styles.container}>
         <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.inner}
         >
            <View style={styles.card}>
               <Text style={styles.hello}>hello!</Text>

               {/* Role Selector */}
               <View style={styles.roleRow}>
                  <TouchableOpacity
                     style={styles.roleOption}
                     onPress={() => setRole('doctor')}
                  >
                     <View style={[styles.radio, role === 'doctor' && styles.radioSelected]} />
                     <Text style={styles.roleText}>Doctor</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                     style={styles.roleOption}
                     onPress={() => setRole('patient')}
                  >
                     <View style={[styles.radio, role === 'patient' && styles.radioSelected]} />
                     <Text style={styles.roleText}>Patient</Text>
                  </TouchableOpacity>
               </View>

               <Text style={styles.subtitle}>
                  Please enter your mobile number to login
               </Text>

               {/* Phone Input */}
               <View style={styles.inputRow}>
                  <Text style={styles.countryCode}>+91</Text>
                  <TextInput
                     style={styles.input}
                     placeholder=""
                     keyboardType="phone-pad"
                     maxLength={10}
                     value={phone}
                     onChangeText={setPhone}
                  />
               </View>

               <Text style={styles.otpHint}>OTP will be sent to this number</Text>

               {/* Terms + Next Button Row */}
               <View style={styles.bottomRow}>
                  <Text style={styles.terms}>
                     By signing up, I agree to the{' '}
                     <Text style={styles.termsBold}>Terms and Conditions</Text>
                     {' '}of ApnaDoctor
                  </Text>

                  <TouchableOpacity
                     style={[styles.nextBtn, phone.length < 10 && styles.nextBtnDisabled]}
                     onPress={handleNext}
                     disabled={phone.length < 10}
                  >
                     <Text style={styles.nextArrow}>→</Text>
                  </TouchableOpacity>
               </View>
            </View>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}

const TEAL = '#1A7E8A';

const styles = StyleSheet.create({
   container: { flex: 1, backgroundColor: '#f0f0f0' },
   inner: { flex: 1, justifyContent: 'center', padding: 20 },
   card: {
      backgroundColor: '#fff',
      borderRadius: 16,
      padding: 24,
   },
   hello: { fontSize: 32, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 16 },
   roleRow: { flexDirection: 'row', gap: 24, marginBottom: 20 },
   roleOption: { flexDirection: 'row', alignItems: 'center', gap: 8 },
   radio: {
      width: 18, height: 18, borderRadius: 9,
      borderWidth: 2, borderColor: '#aaa',
   },
   radioSelected: { borderColor: TEAL, backgroundColor: TEAL },
   roleText: { fontSize: 15, color: '#333' },
   subtitle: { fontSize: 18, color: TEAL, fontWeight: '500', marginBottom: 20 },
   inputRow: {
      flexDirection: 'row', alignItems: 'flex-end',
      borderBottomWidth: 2, borderBottomColor: TEAL, paddingBottom: 4, marginBottom: 8
   },
   countryCode: { fontSize: 18, color: '#333', marginRight: 8 },
   input: { flex: 1, fontSize: 18, color: '#333', padding: 0 },
   otpHint: { fontSize: 13, color: '#999', marginBottom: 20 },
   bottomRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   terms: { flex: 1, fontSize: 13, color: '#555', lineHeight: 18 },
   termsBold: { fontWeight: 'bold', color: '#333' },
   nextBtn: {
      width: 52, height: 52, borderRadius: 26,
      backgroundColor: '#F5C27A',
      alignItems: 'center', justifyContent: 'center',
   },
   nextBtnDisabled: { backgroundColor: '#ddd' },
   nextArrow: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
});
