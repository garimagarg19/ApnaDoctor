import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
   Alert,
   KeyboardAvoidingView,
   Platform,
   ScrollView,
   StatusBar,
   StyleSheet,
   Text,
   TextInput,
   TouchableOpacity,
   View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TEAL = '#1A7E8A';

const specializations = [
   'Cardiologist', 'Dermatologist', 'General Physician', 'Neurologist',
   'Orthopedic', 'Pediatrician', 'Psychiatrist', 'Gynecologist',
];

export default function DoctorProfileEditScreen() {
   const router = useRouter();

   const [name, setName] = useState('Dr. Rajesh Kumar');
   const [qualification, setQualification] = useState('MBBS, MD (Cardiology)');
   const [experience, setExperience] = useState('12');
   const [hospital, setHospital] = useState('Apollo Hospital, New Delhi');
   const [videoFee, setVideoFee] = useState('500');
   const [chatFee, setChatFee] = useState('300');
   const [bio, setBio] = useState('Experienced cardiologist with over 12 years of practice specializing in interventional cardiology and heart failure management.');
   const [selectedSpec, setSelectedSpec] = useState('Cardiologist');

   const handleSave = () => {
      if (!name.trim() || !qualification.trim()) {
         Alert.alert('Validation', 'Name and qualification are required.');
         return;
      }
      Alert.alert('Profile Updated', 'Your profile changes have been saved successfully.', [
         { text: 'OK', onPress: () => router.back() },
      ]);
   };

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
         >
            {/* Top Bar */}
            <View style={styles.topBar}>
               <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                  <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
               </TouchableOpacity>
               <Text style={styles.barTitle}>Edit Profile</Text>
               <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
                  <Text style={styles.saveBtnTxt}>Save</Text>
               </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
               {/* Avatar */}
               <View style={styles.avatarSection}>
                  <View style={styles.avatarWrap}>
                     <Text style={styles.avatarTxt}>RK</Text>
                  </View>
                  <TouchableOpacity style={styles.changePhotoBtn}>
                     <Ionicons name="camera-outline" size={14} color={TEAL} />
                     <Text style={styles.changePhotoTxt}>Change Photo</Text>
                  </TouchableOpacity>
               </View>

               {/* Personal Info */}
               <Text style={styles.groupLabel}>Personal Information</Text>
               <View style={styles.groupBg}>
                  <Text style={styles.label}>Full Name</Text>
                  <TextInput
                     style={styles.input}
                     value={name}
                     onChangeText={setName}
                     placeholder="Dr. Full Name"
                  />

                  <Text style={styles.label}>Qualification</Text>
                  <TextInput
                     style={styles.input}
                     value={qualification}
                     onChangeText={setQualification}
                     placeholder="e.g. MBBS, MD (Cardiology)"
                  />

                  <Text style={styles.label}>Experience (years)</Text>
                  <TextInput
                     style={styles.input}
                     value={experience}
                     onChangeText={setExperience}
                     keyboardType="numeric"
                     placeholder="Years of experience"
                  />

                  <Text style={[styles.label, { marginTop: 0 }]}>Hospital / Clinic</Text>
                  <TextInput
                     style={[styles.input, { borderBottomWidth: 0 }]}
                     value={hospital}
                     onChangeText={setHospital}
                     placeholder="Hospital or clinic name"
                  />
               </View>

               {/* Specialization */}
               <Text style={styles.groupLabel}>Specialization</Text>
               <View style={styles.groupBg}>
                  <View style={styles.specGrid}>
                     {specializations.map(s => (
                        <TouchableOpacity
                           key={s}
                           style={[styles.specChip, selectedSpec === s && styles.specChipActive]}
                           onPress={() => setSelectedSpec(s)}
                        >
                           <Text style={[styles.specChipTxt, selectedSpec === s && styles.specChipTxtActive]}>
                              {s}
                           </Text>
                        </TouchableOpacity>
                     ))}
                  </View>
               </View>

               {/* Consultation Fees */}
               <Text style={styles.groupLabel}>Consultation Fees</Text>
               <View style={styles.groupBg}>
                  <Text style={styles.label}>Video Consultation (₹)</Text>
                  <TextInput
                     style={styles.input}
                     value={videoFee}
                     onChangeText={setVideoFee}
                     keyboardType="numeric"
                     placeholder="Amount in INR"
                  />
                  <Text style={[styles.label, { marginTop: 0 }]}>Chat Consultation (₹)</Text>
                  <TextInput
                     style={[styles.input, { borderBottomWidth: 0 }]}
                     value={chatFee}
                     onChangeText={setChatFee}
                     keyboardType="numeric"
                     placeholder="Amount in INR"
                  />
               </View>

               {/* Bio */}
               <Text style={styles.groupLabel}>Professional Bio</Text>
               <View style={styles.groupBg}>
                  <TextInput
                     style={styles.bioInput}
                     value={bio}
                     onChangeText={setBio}
                     multiline
                     numberOfLines={4}
                     placeholder="Describe your expertise and approach..."
                  />
               </View>

               <TouchableOpacity style={styles.saveFullBtn} onPress={handleSave}>
                  <Text style={styles.saveFullBtnTxt}>Save Changes</Text>
               </TouchableOpacity>
            </ScrollView>
         </KeyboardAvoidingView>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
   backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   barTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
   saveBtn: { backgroundColor: TEAL, paddingHorizontal: 16, paddingVertical: 7, borderRadius: 8 },
   saveBtnTxt: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
   scroll: { padding: 16, paddingBottom: 40 },
   avatarSection: { alignItems: 'center', marginVertical: 16 },
   avatarWrap: { width: 80, height: 80, borderRadius: 40, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: TEAL, shadowOpacity: 0.25, shadowRadius: 5, shadowOffset: { width: 0, height: 3 } },
   avatarTxt: { color: '#fff', fontWeight: 'bold', fontSize: 28 },
   changePhotoBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
   changePhotoTxt: { fontSize: 13, color: TEAL, fontWeight: '600' },
   groupLabel: { fontSize: 12, fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 16, marginBottom: 8, marginLeft: 4 },
   groupBg: { backgroundColor: '#fff', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   label: { fontSize: 12, fontWeight: '600', color: '#888', marginTop: 10, marginBottom: 4 },
   input: { fontSize: 14, color: '#1a1a1a', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
   specGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
   specChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5, borderColor: '#eee', backgroundColor: '#fafafa' },
   specChipActive: { borderColor: TEAL, backgroundColor: '#E8F5F7' },
   specChipTxt: { fontSize: 13, color: '#555', fontWeight: '500' },
   specChipTxtActive: { color: TEAL, fontWeight: '700' },
   bioInput: { fontSize: 14, color: '#1a1a1a', minHeight: 100, textAlignVertical: 'top', lineHeight: 22 },
   saveFullBtn: { backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 24, elevation: 3, shadowColor: TEAL, shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 3 } },
   saveFullBtnTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
});
