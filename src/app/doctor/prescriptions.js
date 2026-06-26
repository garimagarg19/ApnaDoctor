import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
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

const initialPrescriptions = [
   { id: '1', patient: 'Rahul Sharma', date: '24 Jun 2026', diagnosis: 'Hypertension', medicines: 2, status: 'sent' },
   { id: '2', patient: 'Priya Mehta', date: '22 Jun 2026', diagnosis: 'Arrhythmia follow-up', medicines: 3, status: 'sent' },
   { id: '3', patient: 'Amit Verma', date: '18 Jun 2026', diagnosis: 'Post-ECG review', medicines: 1, status: 'sent' },
   { id: '4', patient: 'Sneha Gupta', date: '15 Jun 2026', diagnosis: 'Palpitations', medicines: 2, status: 'sent' },
   { id: '5', patient: 'Deepak Yadav', date: '10 Jun 2026', diagnosis: 'Heart Failure management', medicines: 4, status: 'sent' },
];

export default function DoctorPrescriptionsScreen() {
   const router = useRouter();
   const [query, setQuery] = useState('');

   const filtered = initialPrescriptions.filter(p =>
      p.patient.toLowerCase().includes(query.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(query.toLowerCase())
   );

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         {/* Top Bar */}
         <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
               <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
            </TouchableOpacity>
            <Text style={styles.barTitle}>Prescriptions</Text>
            <TouchableOpacity
               style={styles.addBtn}
               onPress={() => router.push('/doctor/prescription-write')}
            >
               <Ionicons name="add" size={22} color={TEAL} />
            </TouchableOpacity>
         </View>

         {/* Search */}
         <View style={styles.searchRow}>
            <Ionicons name="search" size={19} color="#888" style={{ marginRight: 8 }} />
            <TextInput
               style={styles.searchInput}
               placeholder="Search patient or diagnosis..."
               value={query}
               onChangeText={setQuery}
               placeholderTextColor="#aaa"
            />
            {query ? (
               <TouchableOpacity onPress={() => setQuery('')}>
                  <Ionicons name="close-circle" size={18} color="#888" />
               </TouchableOpacity>
            ) : null}
         </View>

         <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
            {filtered.length === 0 ? (
               <View style={styles.emptyView}>
                  <MaterialCommunityIcons name="file-document-outline" size={60} color="#ccc" />
                  <Text style={styles.emptyTxt}>No prescriptions found</Text>
               </View>
            ) : filtered.map(rx => (
               <TouchableOpacity key={rx.id} style={styles.card} activeOpacity={0.85}>
                  <View style={styles.cardHeader}>
                     <View style={styles.rxIcon}>
                        <MaterialCommunityIcons name="prescription" size={22} color={TEAL} />
                     </View>
                     <View style={{ flex: 1 }}>
                        <Text style={styles.patientName}>{rx.patient}</Text>
                        <Text style={styles.diagnosis}>{rx.diagnosis}</Text>
                     </View>
                     <View style={styles.sentBadge}>
                        <Ionicons name="checkmark-circle" size={13} color="#1D9E75" style={{ marginRight: 4 }} />
                        <Text style={styles.sentTxt}>Sent</Text>
                     </View>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.cardFooter}>
                     <View style={styles.footerItem}>
                        <Ionicons name="calendar-outline" size={13} color="#888" />
                        <Text style={styles.footerTxt}>{rx.date}</Text>
                     </View>
                     <View style={styles.footerItem}>
                        <Ionicons name="medical-outline" size={13} color="#888" />
                        <Text style={styles.footerTxt}>{rx.medicines} medicine{rx.medicines > 1 ? 's' : ''}</Text>
                     </View>
                     <TouchableOpacity
                        style={styles.viewBtn}
                        onPress={() => router.push({
                           pathname: '/doctor/prescription-write',
                           params: { patientName: rx.patient, diagnosis: rx.diagnosis }
                        })}
                     >
                        <Text style={styles.viewBtnTxt}>View</Text>
                     </TouchableOpacity>
                  </View>
               </TouchableOpacity>
            ))}
         </ScrollView>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
   backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   barTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
   addBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, marginTop: 12, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: '#eee', marginBottom: 4 },
   searchInput: { flex: 1, fontSize: 14, color: '#333', padding: 0 },
   scroll: { padding: 16, paddingBottom: 100 },
   emptyView: { alignItems: 'center', justifyContent: 'center', marginTop: 60 },
   emptyTxt: { fontSize: 14, color: '#999', marginTop: 12 },
   card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   rxIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   patientName: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
   diagnosis: { fontSize: 12, color: '#888', marginTop: 2 },
   sentBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E1F5EE', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
   sentTxt: { fontSize: 12, fontWeight: '700', color: '#085041' },
   divider: { height: 1, backgroundColor: '#f5f5f5', marginVertical: 10 },
   cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   footerItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
   footerTxt: { fontSize: 12, color: '#666' },
   viewBtn: { marginLeft: 'auto', borderWidth: 1.5, borderColor: TEAL, paddingHorizontal: 14, paddingVertical: 5, borderRadius: 8 },
   viewBtnTxt: { fontSize: 12, fontWeight: '700', color: TEAL },
   fab: { position: 'absolute', bottom: 24, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: TEAL, shadowOpacity: 0.35, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
});
