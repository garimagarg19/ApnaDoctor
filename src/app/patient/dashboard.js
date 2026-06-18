import React from 'react';
import {
   View, Text, ScrollView, TouchableOpacity,
   StyleSheet, SafeAreaView
} from 'react-native';

const TEAL = '#1A7E8A';

const upcomingAppointments = [
   { id: 1, doctor: 'Dr. Rajesh Kumar', spec: 'Cardiologist', date: 'Today, 3:00 PM', type: 'Video' },
   { id: 2, doctor: 'Dr. Sunita Rao', spec: 'Dermatologist', date: 'Tomorrow, 11 AM', type: 'Chat' },
];

export default function PatientDashboard() {
   return (
      <SafeAreaView style={styles.safe}>
         <ScrollView contentContainerStyle={styles.scroll}>

            {/* Header */}
            <View style={styles.header}>
               <View>
                  <Text style={styles.greeting}>Good morning,</Text>
                  <Text style={styles.name}>Rahul Sharma</Text>
               </View>
               <View style={styles.avatarWrap}>
                  <Text style={styles.avatarTxt}>RS</Text>
               </View>
            </View>

            {/* Health card */}
            <View style={styles.healthCard}>
               <Text style={styles.healthTitle}>Your health summary</Text>
               <View style={styles.healthRow}>
                  {[
                     { label: 'Blood group', value: 'B+' },
                     { label: 'Age', value: '28' },
                     { label: 'Weight', value: '72 kg' },
                  ].map(h => (
                     <View key={h.label} style={styles.healthItem}>
                        <Text style={styles.healthVal}>{h.value}</Text>
                        <Text style={styles.healthLabel}>{h.label}</Text>
                     </View>
                  ))}
               </View>
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>What do you need?</Text>
            <View style={styles.quickGrid}>
               {[
                  { icon: 'ti-stethoscope', label: 'Find doctor' },
                  { icon: 'ti-video', label: 'Video consult' },
                  { icon: 'ti-message', label: 'Chat doctor' },
                  { icon: 'ti-file-text', label: 'My records' },
               ].map(q => (
                  <TouchableOpacity key={q.label} style={styles.quickCard}>
                     <Text style={{ fontSize: 26, color: TEAL }} className={q.icon} />
                     <Text style={styles.quickLabel}>{q.label}</Text>
                  </TouchableOpacity>
               ))}
            </View>

            {/* Upcoming Appointments */}
            <Text style={styles.sectionTitle}>Upcoming appointments</Text>
            {upcomingAppointments.map(a => (
               <View key={a.id} style={styles.apptCard}>
                  <View style={styles.apptAvatar}>
                     <Text style={styles.apptAvatarTxt}>{a.doctor.split(' ').slice(1).map(w => w[0]).join('')}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                     <Text style={styles.apptName}>{a.doctor}</Text>
                     <Text style={styles.apptSpec}>{a.spec}</Text>
                     <Text style={styles.apptMeta}>{a.date} · {a.type}</Text>
                  </View>
                  <TouchableOpacity style={styles.joinBtn}>
                     <Text style={styles.joinTxt}>Join</Text>
                  </TouchableOpacity>
               </View>
            ))}

            {/* Recent prescriptions */}
            <Text style={styles.sectionTitle}>Recent prescriptions</Text>
            <View style={styles.rxCard}>
               <Text style={styles.rxDoc}>Dr. Rajesh Kumar</Text>
               <Text style={styles.rxDate}>15 Jun 2026</Text>
               <Text style={styles.rxMeds}>Metoprolol 25mg, Aspirin 75mg</Text>
               <TouchableOpacity style={styles.rxBtn}>
                  <Text style={styles.rxBtnTxt}>Download PDF</Text>
               </TouchableOpacity>
            </View>

         </ScrollView>

         {/* Bottom Nav */}
         <View style={styles.bottomNav}>
            {[
               { icon: 'ti-home', label: 'Home' },
               { icon: 'ti-calendar', label: 'Appointments' },
               { icon: 'ti-file', label: 'Records' },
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
   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
   greeting: { fontSize: 13, color: '#888' },
   name: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a' },
   avatarWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#378ADD', alignItems: 'center', justifyContent: 'center' },
   avatarTxt: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
   healthCard: { backgroundColor: '#1A7E8A', borderRadius: 16, padding: 18, marginBottom: 20 },
   healthTitle: { fontSize: 14, color: '#9FE1CB', marginBottom: 14 },
   healthRow: { flexDirection: 'row', justifyContent: 'space-around' },
   healthItem: { alignItems: 'center' },
   healthVal: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
   healthLabel: { fontSize: 12, color: '#9FE1CB', marginTop: 2 },
   sectionTitle: { fontSize: 15, fontWeight: '600', color: '#1a1a1a', marginBottom: 10 },
   quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
   quickCard: { flex: 1, minWidth: '45%', backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center', borderWidth: 0.5, borderColor: '#e0e0e0' },
   quickLabel: { fontSize: 13, color: '#555', marginTop: 8 },
   apptCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 0.5, borderColor: '#e0e0e0' },
   apptAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E1F5EE', alignItems: 'center', justifyContent: 'center' },
   apptAvatarTxt: { fontSize: 14, fontWeight: 'bold', color: '#085041' },
   apptName: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
   apptSpec: { fontSize: 12, color: TEAL },
   apptMeta: { fontSize: 12, color: '#888', marginTop: 2 },
   joinBtn: { backgroundColor: '#1A7E8A', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
   joinTxt: { color: '#fff', fontSize: 13, fontWeight: '600' },
   rxCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#e0e0e0', marginBottom: 20 },
   rxDoc: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
   rxDate: { fontSize: 12, color: '#888', marginBottom: 6 },
   rxMeds: { fontSize: 13, color: '#555', marginBottom: 12 },
   rxBtn: { borderWidth: 1, borderColor: TEAL, borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
   rxBtnTxt: { color: TEAL, fontSize: 13, fontWeight: '600' },
   bottomNav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 0.5, borderTopColor: '#e0e0e0', paddingVertical: 10 },
   navItem: { flex: 1, alignItems: 'center', gap: 4 },
   navLabel: { fontSize: 10, color: '#888' },
});
