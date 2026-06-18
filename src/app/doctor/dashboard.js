import React, { useState } from 'react';
import {
   View, Text, ScrollView, TouchableOpacity,
   StyleSheet, SafeAreaView
} from 'react-native';
import { useRouter } from 'expo-router';

const TEAL = '#1A7E8A';

const todayAppointments = [
   { id: 1, name: 'Rahul Sharma', time: '10:00 AM', type: 'Video', status: 'upcoming' },
   { id: 2, name: 'Priya Mehta', time: '11:30 AM', type: 'Audio', status: 'upcoming' },
   { id: 3, name: 'Amit Verma', time: '01:00 PM', type: 'Chat', status: 'completed' },
   { id: 4, name: 'Sneha Gupta', time: '03:00 PM', type: 'Video', status: 'upcoming' },
];

export default function DoctorDashboard() {
   const router = useRouter();
   const [available, setAvailable] = useState(true);

   return (
      <SafeAreaView style={styles.safe}>
         <ScrollView contentContainerStyle={styles.scroll}>

            {/* Header */}
            <View style={styles.header}>
               <View>
                  <Text style={styles.greeting}>Good morning,</Text>
                  <Text style={styles.name}>Dr. Rajesh Kumar</Text>
                  <Text style={styles.spec}>Cardiologist</Text>
               </View>
               <View style={styles.avatarWrap}>
                  <Text style={styles.avatarTxt}>RK</Text>
               </View>
            </View>

            {/* Availability Toggle */}
            <TouchableOpacity
               style={[styles.availRow, { backgroundColor: available ? '#E1F5EE' : '#fafafa' }]}
               onPress={() => setAvailable(!available)}
            >
               <View style={[styles.dot, { backgroundColor: available ? '#1D9E75' : '#aaa' }]} />
               <Text style={[styles.availTxt, { color: available ? '#085041' : '#888' }]}>
                  {available ? 'You are available for consultations' : 'You are currently unavailable'}
               </Text>
            </TouchableOpacity>

            {/* Stats */}
            <View style={styles.statsRow}>
               {[
                  { label: "Today's patients", value: '8' },
                  { label: 'This month', value: '143' },
                  { label: 'Earnings today', value: '₹3,200' },
                  { label: 'Rating', value: '4.8★' },
               ].map(s => (
                  <View key={s.label} style={styles.statCard}>
                     <Text style={styles.statLabel}>{s.label}</Text>
                     <Text style={styles.statValue}>{s.value}</Text>
                  </View>
               ))}
            </View>

            {/* Today's Appointments */}
            <Text style={styles.sectionTitle}>Today's appointments</Text>
            {todayAppointments.map(a => (
               <View key={a.id} style={styles.apptCard}>
                  <View style={styles.apptLeft}>
                     <View style={styles.apptAvatar}>
                        <Text style={styles.apptAvatarTxt}>{a.name.split(' ').map(w => w[0]).join('')}</Text>
                     </View>
                     <View>
                        <Text style={styles.apptName}>{a.name}</Text>
                        <Text style={styles.apptMeta}>{a.time} · {a.type}</Text>
                     </View>
                  </View>
                  <View style={[styles.badge,
                  a.status === 'completed' ? styles.badgeDone : styles.badgeUp]}>
                     <Text style={[styles.badgeTxt,
                     a.status === 'completed' ? styles.badgeDoneTxt : styles.badgeUpTxt]}>
                        {a.status === 'completed' ? 'Done' : 'Upcoming'}
                     </Text>
                  </View>
               </View>
            ))}

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick actions</Text>
            <View style={styles.quickGrid}>
               {[
                  { icon: 'ti-calendar', label: 'Schedule' },
                  { icon: 'ti-file-text', label: 'Prescriptions' },
                  { icon: 'ti-users', label: 'My patients' },
                  { icon: 'ti-currency-rupee', label: 'Earnings' },
               ].map(q => (
                  <TouchableOpacity key={q.label} style={styles.quickCard}>
                     <Text style={[styles.quickIcon, { fontSize: 24, color: TEAL }]}>
                        <Text className={q.icon} />
                     </Text>
                     <Text style={styles.quickLabel}>{q.label}</Text>
                  </TouchableOpacity>
               ))}
            </View>

         </ScrollView>

         {/* Bottom Nav */}
         <View style={styles.bottomNav}>
            {[
               { icon: 'ti-home', label: 'Home' },
               { icon: 'ti-calendar', label: 'Appointments' },
               { icon: 'ti-users', label: 'Patients' },
               { icon: 'ti-user', label: 'Profile' },
            ].map(n => (
               <TouchableOpacity key={n.label} style={styles.navItem}>
                  <Text style={{ fontSize: 20, color: TEAL }} className={n.icon} />
                  <Text style={styles.navLabel}>{n.label}</Text>
               </TouchableOpacity>
            ))}
         </View>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f5f5f5' },
   scroll: { padding: 16, paddingBottom: 80 },
   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
   greeting: { fontSize: 13, color: '#888' },
   name: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a' },
   spec: { fontSize: 13, color: TEAL },
   avatarWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1A7E8A', alignItems: 'center', justifyContent: 'center' },
   avatarTxt: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
   availRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, marginBottom: 16 },
   dot: { width: 10, height: 10, borderRadius: 5 },
   availTxt: { fontSize: 13, fontWeight: '500' },
   statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
   statCard: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: '#e0e0e0' },
   statLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
   statValue: { fontSize: 18, fontWeight: 'bold', color: '#1a1a1a' },
   sectionTitle: { fontSize: 15, fontWeight: '600', color: '#1a1a1a', marginBottom: 10 },
   apptCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 0.5, borderColor: '#e0e0e0' },
   apptLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
   apptAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E1F5EE', alignItems: 'center', justifyContent: 'center' },
   apptAvatarTxt: { fontSize: 13, fontWeight: 'bold', color: '#085041' },
   apptName: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
   apptMeta: { fontSize: 12, color: '#888' },
   badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
   badgeDone: { backgroundColor: '#E1F5EE' },
   badgeUp: { backgroundColor: '#E6F1FB' },
   badgeTxt: { fontSize: 12, fontWeight: '600' },
   badgeDoneTxt: { color: '#085041' },
   badgeUpTxt: { color: '#0C447C' },
   quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
   quickCard: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 0.5, borderColor: '#e0e0e0' },
   quickLabel: { fontSize: 13, color: '#555', marginTop: 8 },
   bottomNav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 0.5, borderTopColor: '#e0e0e0', paddingVertical: 10 },
   navItem: { flex: 1, alignItems: 'center', gap: 4 },
   navLabel: { fontSize: 10, color: '#888' },
});
