import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function RoleSelectionScreen() {
   const router = useRouter();
   const { token } = useAuth();

   function choosePatient() {
      if (!token) {
         router.push({ pathname: '/auth/phone-entry', params: { intendedRole: 'PATIENT' } });
      } else {
         router.push('/patient/profile-setup');
      }
   }

   function chooseDoctor() {
      if (!token) {
         router.push({ pathname: '/auth/phone-entry', params: { intendedRole: 'DOCTOR' } });
      } else {
         router.push('/doctor/registration');
      }
   }

   return (
      <View style={styles.container}>
         <Text style={styles.title}>Welcome to Apna Doctor</Text>
         <Text style={styles.subtitle}>How would you like to continue?</Text>

         <TouchableOpacity style={styles.button} onPress={choosePatient}>
            <Text style={styles.buttonText}>I'm a Patient</Text>
         </TouchableOpacity>

         <TouchableOpacity style={[styles.button, styles.doctorButton]} onPress={chooseDoctor}>
            <Text style={styles.buttonText}>I'm a Doctor</Text>
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
   title: { fontSize: 24, fontWeight: '700', textAlign: 'center' },
   subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 16 },
   button: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center' },
   doctorButton: { backgroundColor: '#059669' },
   buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
