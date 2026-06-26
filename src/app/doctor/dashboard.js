import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
   ScrollView,
   StatusBar,
   StyleSheet,
   Text,
   TouchableOpacity,
   View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DoctorBottomNav from '../../components/DoctorBottomNav';

const TEAL = '#1A7E8A';
const GREEN = '#1D9E75';

const todayAppointments = [
   { id: '1', name: 'Rahul Sharma', time: '10:00 AM', type: 'Video', status: 'upcoming' },
   { id: '2', name: 'Priya Mehta', time: '11:30 AM', type: 'Audio', status: 'upcoming' },
   { id: '3', name: 'Amit Verma', time: '01:00 PM', type: 'Chat', status: 'completed' },
   { id: '4', name: 'Sneha Gupta', time: '03:00 PM', type: 'Video', status: 'upcoming' },
];

export default function DoctorDashboard() {
   const router = useRouter();
   const [available, setAvailable] = useState(true);

   const quickActions = [
      { icon: 'calendar-outline', label: 'Schedule', route: '/doctor/schedule' },
      { icon: 'document-text-outline', label: 'Prescriptions', route: '/doctor/prescriptions' },
      { icon: 'people-outline', label: 'My Patients', route: '/doctor/patients' },
      { icon: 'cash-outline', label: 'Earnings', route: '/doctor/earnings' },
   ];

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

            {/* Header */}
            <View style={styles.header}>
               <View>
                  <Text style={styles.greeting}>Good morning,</Text>
                  <Text style={styles.name}>Dr. Rajesh Kumar</Text>
                  <Text style={styles.spec}>Cardiologist · MBBS, MD</Text>
               </View>
               <TouchableOpacity
                  style={styles.avatarWrap}
                  onPress={() => router.push('/doctor/profile')}
               >
                  <Text style={styles.avatarTxt}>RK</Text>
               </TouchableOpacity>
            </View>

            {/* Availability Toggle */}
            <TouchableOpacity
               style={[styles.availRow, { backgroundColor: available ? '#E1F5EE' : '#fafafa', borderColor: available ? '#AADEC8' : '#eee' }]}
               onPress={() => setAvailable(!available)}
               activeOpacity={0.8}
            >
               <View style={[styles.dot, { backgroundColor: available ? GREEN : '#aaa' }]} />
               <View style={{ flex: 1 }}>
                  <Text style={[styles.availTxt, { color: available ? '#085041' : '#888' }]}>
                     {available ? 'You are available for consultations' : 'You are currently unavailable'}
                  </Text>
                  <Text style={[styles.availSub, { color: available ? '#3DAB82' : '#bbb' }]}>
                     {available ? 'Tap to go offline' : 'Tap to go online'}
                  </Text>
               </View>
               <Ionicons name={available ? 'toggle' : 'toggle-outline'} size={32} color={available ? GREEN : '#ccc'} />
            </TouchableOpacity>

            {/* Stats */}
            <View style={styles.statsRow}>
               {[
                  { label: "Today's patients", value: '8', icon: 'person', color: TEAL, bg: '#E8F5F7' },
                  { label: 'This month', value: '143', icon: 'calendar', color: '#378ADD', bg: '#E6F1FB' },
                  { label: 'Today earnings', value: '₹3,200', icon: 'cash', color: GREEN, bg: '#E1F5EE' },
                  { label: 'My rating', value: '4.8★', icon: 'star', color: '#F5A623', bg: '#FEF5E7' },
               ].map(s => (
                  <View key={s.label} style={styles.statCard}>
                     <View style={[styles.statIconBg, { backgroundColor: s.bg }]}>
                        <Ionicons name={s.icon} size={18} color={s.color} />
                     </View>
                     <Text style={styles.statValue}>{s.value}</Text>
                     <Text style={styles.statLabel}>{s.label}</Text>
                  </View>
               ))}
            </View>

            {/* Today's Appointments */}
            <View style={styles.sectionHeaderRow}>
               <Text style={styles.sectionTitle}>Today's appointments</Text>
               <TouchableOpacity onPress={() => router.push('/doctor/appointments')}>
                  <Text style={styles.seeAll}>See all</Text>
               </TouchableOpacity>
            </View>
            {todayAppointments.map(a => (
               <TouchableOpacity
                  key={a.id}
                  style={styles.apptCard}
                  onPress={() => {
                     if (a.status === 'upcoming') {
                        const params = { patientName: a.name, diagnosis: a.issue };
                        if (a.type === 'Video') router.push({ pathname: '/doctor/consultation-call', params });
                        else if (a.type === 'Chat') router.push({ pathname: '/doctor/consultation-chat', params });
                     }
                  }}
                  activeOpacity={0.85}
               >
                  <View style={styles.apptAvatar}>
                     <Text style={styles.apptAvatarTxt}>
                        {a.name.split(' ').map(w => w[0]).join('')}
                     </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                     <Text style={styles.apptName}>{a.name}</Text>
                     <View style={styles.apptMetaRow}>
                        <Ionicons name="time-outline" size={12} color="#888" style={{ marginRight: 4 }} />
                        <Text style={styles.apptMeta}>{a.time}</Text>
                        <View style={styles.typePill}>
                           <Ionicons
                              name={a.type === 'Video' ? 'videocam' : a.type === 'Audio' ? 'call' : 'chatbubbles'}
                              size={10} color={TEAL}
                           />
                           <Text style={styles.typePillTxt}>{a.type}</Text>
                        </View>
                     </View>
                  </View>
                  <View style={[styles.badge, a.status === 'completed' ? styles.badgeDone : styles.badgeUp]}>
                     <Text style={[styles.badgeTxt, a.status === 'completed' ? styles.badgeDoneTxt : styles.badgeUpTxt]}>
                        {a.status === 'completed' ? 'Done' : 'Start'}
                     </Text>
                  </View>
               </TouchableOpacity>
            ))}

            {/* Quick Actions */}
            <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Quick actions</Text>
            <View style={styles.quickGrid}>
               {quickActions.map(q => (
                  <TouchableOpacity
                     key={q.label}
                     style={styles.quickCard}
                     onPress={() => router.push(q.route)}
                     activeOpacity={0.85}
                  >
                     <View style={styles.quickIconBg}>
                        <Ionicons name={q.icon} size={24} color={TEAL} />
                     </View>
                     <Text style={styles.quickLabel}>{q.label}</Text>
                  </TouchableOpacity>
               ))}
            </View>

            {/* Recent Reviews */}
            <Text style={styles.sectionTitle}>Recent patient feedback</Text>
            {[
               { name: 'Kavya Nair', rating: 5, comment: 'Very thorough and patient. Explained everything clearly.' },
               { name: 'Rohit Jain', rating: 4, comment: 'Great experience, quick diagnosis and helpful advice.' },
            ].map((r, i) => (
               <View key={i} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                     <View style={styles.reviewAvatar}>
                        <Text style={styles.reviewAvatarTxt}>{r.name.split(' ').map(w => w[0]).join('')}</Text>
                     </View>
                     <View style={{ flex: 1 }}>
                        <Text style={styles.reviewName}>{r.name}</Text>
                        <View style={styles.starsRow}>
                           {Array.from({ length: 5 }).map((_, s) => (
                              <Ionicons key={s} name="star" size={12} color={s < r.rating ? '#F5A623' : '#ddd'} />
                           ))}
                        </View>
                     </View>
                  </View>
                  <Text style={styles.reviewComment}>{r.comment}</Text>
               </View>
            ))}

         </ScrollView>

         <DoctorBottomNav activeTab="home" />
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   scroll: { padding: 16, paddingBottom: 100 },
   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
   greeting: { fontSize: 13, color: '#666', fontWeight: '500' },
   name: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a', marginTop: 2 },
   spec: { fontSize: 13, color: TEAL, marginTop: 2, fontWeight: '500' },
   avatarWrap: { width: 50, height: 50, borderRadius: 25, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: TEAL, shadowOpacity: 0.25, shadowRadius: 5, shadowOffset: { width: 0, height: 3 } },
   avatarTxt: { color: '#fff', fontWeight: 'bold', fontSize: 17 },
   availRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, marginBottom: 18, borderWidth: 1 },
   dot: { width: 10, height: 10, borderRadius: 5 },
   availTxt: { fontSize: 14, fontWeight: '600' },
   availSub: { fontSize: 11, marginTop: 2 },
   statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 22 },
   statCard: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   statIconBg: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
   statLabel: { fontSize: 12, color: '#888', marginTop: 2 },
   statValue: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a' },
   sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
   sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
   seeAll: { fontSize: 13, fontWeight: '600', color: TEAL },
   apptCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   apptAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   apptAvatarTxt: { fontSize: 14, fontWeight: 'bold', color: TEAL },
   apptName: { fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
   apptMetaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
   apptMeta: { fontSize: 12, color: '#666' },
   typePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5F7', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6, gap: 3 },
   typePillTxt: { fontSize: 10, fontWeight: '700', color: TEAL },
   badge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
   badgeDone: { backgroundColor: '#E1F5EE' },
   badgeUp: { backgroundColor: TEAL },
   badgeTxt: { fontSize: 12, fontWeight: '700' },
   badgeDoneTxt: { color: '#085041' },
   badgeUpTxt: { color: '#fff' },
   quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 22 },
   quickCard: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   quickIconBg: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
   quickLabel: { fontSize: 13, fontWeight: '600', color: '#333' },
   reviewCard: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
   reviewAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   reviewAvatarTxt: { fontSize: 13, fontWeight: 'bold', color: TEAL },
   reviewName: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
   starsRow: { flexDirection: 'row', gap: 2, marginTop: 3 },
   reviewComment: { fontSize: 13, color: '#555', lineHeight: 19 },
});
