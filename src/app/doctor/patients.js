import { Ionicons } from '@expo/vector-icons';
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
import DoctorBottomNav from '../../components/DoctorBottomNav';

const TEAL = '#1A7E8A';

const allPatients = [
   { id: '1', name: 'Rahul Sharma', age: 28, gender: 'Male', lastVisit: '24 Jun 2026', condition: 'Hypertension', visits: 6 },
   { id: '2', name: 'Priya Mehta', age: 34, gender: 'Female', lastVisit: '22 Jun 2026', condition: 'Arrhythmia', visits: 3 },
   { id: '3', name: 'Amit Verma', age: 45, gender: 'Male', lastVisit: '18 Jun 2026', condition: 'Coronary Artery Disease', visits: 9 },
   { id: '4', name: 'Sneha Gupta', age: 30, gender: 'Female', lastVisit: '15 Jun 2026', condition: 'Palpitations', visits: 2 },
   { id: '5', name: 'Deepak Yadav', age: 52, gender: 'Male', lastVisit: '10 Jun 2026', condition: 'Heart Failure', visits: 12 },
   { id: '6', name: 'Kavya Nair', age: 27, gender: 'Female', lastVisit: '05 Jun 2026', condition: 'Routine checkup', visits: 1 },
   { id: '7', name: 'Rohit Jain', age: 41, gender: 'Male', lastVisit: '01 Jun 2026', condition: 'Chest pain', visits: 4 },
   { id: '8', name: 'Anita Rao', age: 60, gender: 'Female', lastVisit: '28 May 2026', condition: 'Hypertension', visits: 15 },
];

export default function DoctorPatientsScreen() {
   const router = useRouter();
   const [query, setQuery] = useState('');

   const filtered = allPatients.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.condition.toLowerCase().includes(query.toLowerCase())
   );

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
               <Text style={styles.title}>My Patients</Text>
               <View style={styles.countBadge}>
                  <Text style={styles.countTxt}>{allPatients.length} total</Text>
               </View>
            </View>

            {/* Search */}
            <View style={styles.searchRow}>
               <Ionicons name="search" size={20} color="#888" style={{ marginRight: 8 }} />
               <TextInput
                  style={styles.searchInput}
                  placeholder="Search by name or condition..."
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

            {/* List */}
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
               {filtered.length === 0 ? (
                  <View style={styles.emptyView}>
                     <Ionicons name="people-outline" size={60} color="#ccc" />
                     <Text style={styles.emptyTxt}>No patients found</Text>
                  </View>
               ) : filtered.map(p => (
                  <TouchableOpacity
                     key={p.id}
                     style={styles.card}
                     activeOpacity={0.85}
                  >
                     <View style={styles.cardLeft}>
                        <View style={styles.avatar}>
                           <Text style={styles.avatarTxt}>{p.name.split(' ').map(w => w[0]).join('')}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                           <Text style={styles.patientName}>{p.name}</Text>
                           <Text style={styles.meta}>{p.gender} · Age {p.age}</Text>
                           <View style={styles.conditionBadge}>
                              <Text style={styles.conditionTxt}>{p.condition}</Text>
                           </View>
                        </View>
                     </View>

                     <View style={styles.divider} />

                     <View style={styles.cardBottom}>
                        <View style={styles.statItem}>
                           <Ionicons name="calendar-outline" size={13} color="#888" />
                           <Text style={styles.statTxt}>Last: {p.lastVisit}</Text>
                        </View>
                        <View style={styles.statItem}>
                           <Ionicons name="repeat-outline" size={13} color="#888" />
                           <Text style={styles.statTxt}>{p.visits} visits</Text>
                        </View>
                        <TouchableOpacity
                           style={styles.viewBtn}
                           onPress={() => router.push({
                              pathname: '/doctor/prescription-write',
                              params: { patientName: p.name, diagnosis: p.condition }
                           })}
                        >
                           <Text style={styles.viewBtnTxt}>Write Rx</Text>
                        </TouchableOpacity>
                     </View>
                  </TouchableOpacity>
               ))}
            </ScrollView>
         </View>

         <DoctorBottomNav activeTab="patients" />
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   container: { flex: 1, paddingBottom: 65 },
   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 12 },
   title: { fontSize: 22, fontWeight: '700', color: '#1a1a1a' },
   countBadge: { backgroundColor: '#E8F5F7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
   countTxt: { fontSize: 12, fontWeight: '700', color: TEAL },
   searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: '#eee', marginBottom: 12 },
   searchInput: { flex: 1, fontSize: 14, color: '#333', padding: 0 },
   scroll: { paddingHorizontal: 16, paddingBottom: 24 },
   emptyView: { alignItems: 'center', justifyContent: 'center', marginTop: 60 },
   emptyTxt: { fontSize: 14, color: '#999', marginTop: 12 },
   card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   avatarTxt: { fontSize: 15, fontWeight: 'bold', color: TEAL },
   patientName: { fontSize: 15, fontWeight: '700', color: '#1a1a1a' },
   meta: { fontSize: 12, color: '#888', marginTop: 2 },
   conditionBadge: { backgroundColor: '#FEF5E7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start', marginTop: 4 },
   conditionTxt: { fontSize: 11, fontWeight: '600', color: '#B67512' },
   divider: { height: 1, backgroundColor: '#f5f5f5', marginVertical: 10 },
   cardBottom: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   statItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
   statTxt: { fontSize: 12, color: '#666' },
   viewBtn: { marginLeft: 'auto', backgroundColor: TEAL, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
   viewBtnTxt: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});
