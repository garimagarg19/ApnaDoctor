import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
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

const faqs = [
   { q: 'How do I update my availability schedule?', a: 'Go to Profile → Availability Schedule to set your working days, time slots, and consultation types.' },
   { q: 'How are payouts processed?', a: 'Earnings are accumulated and you can request a payout anytime. Transfers happen within 2–3 business days to your registered bank account.' },
   { q: 'How do I write a prescription after a consultation?', a: 'After completing a consultation, go to Patients tab, select the patient, and tap "Write Rx". Alternatively, go to Prescriptions from the Profile menu.' },
   { q: 'Can I cancel an accepted appointment?', a: 'Yes. Go to Appointments, select the appointment, and use the Cancel option. The patient will be notified immediately.' },
   { q: 'How is my rating calculated?', a: 'Your rating is an average of all patient reviews after completed consultations. Maintaining quality consultations improves your score.' },
];

export default function DoctorSupportScreen() {
   const router = useRouter();
   const [openFaq, setOpenFaq] = useState(null);
   const [message, setMessage] = useState('');
   const [submitted, setSubmitted] = useState(false);

   const handleSubmit = () => {
      if (!message.trim()) {
         Alert.alert('Empty Message', 'Please describe your issue or question.');
         return;
      }
      setSubmitted(true);
      setMessage('');
      Alert.alert('Ticket Submitted', 'Our support team will get back to you within 24 hours via email or in-app notification.');
   };

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         {/* Top Bar */}
         <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
               <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
            </TouchableOpacity>
            <Text style={styles.barTitle}>Help & Support</Text>
            <View style={{ width: 40 }} />
         </View>

         <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
               {/* Hero */}
               <View style={styles.heroCard}>
                  <MaterialCommunityIcons name="headset" size={40} color="#fff" />
                  <Text style={styles.heroTitle}>We're here to help</Text>
                  <Text style={styles.heroSub}>Browse FAQs or raise a support ticket below</Text>
               </View>

               {/* Quick Contact */}
               <View style={styles.quickRow}>
                  <TouchableOpacity style={styles.quickBtn} onPress={() => Alert.alert('Email Support', 'Composing email to doctors@apnadoctor.in')}>
                     <View style={styles.quickIconBg}>
                        <Ionicons name="mail-outline" size={22} color={TEAL} />
                     </View>
                     <Text style={styles.quickBtnLabel}>Email Us</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.quickBtn} onPress={() => Alert.alert('Phone Support', 'Calling support: 1800-890-2345 (Mon–Fri, 9AM–6PM)')}>
                     <View style={styles.quickIconBg}>
                        <Ionicons name="call-outline" size={22} color={TEAL} />
                     </View>
                     <Text style={styles.quickBtnLabel}>Call Us</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.quickBtn} onPress={() => Alert.alert('Live Chat', 'Connecting to live agent...')}>
                     <View style={styles.quickIconBg}>
                        <Ionicons name="chatbubbles-outline" size={22} color={TEAL} />
                     </View>
                     <Text style={styles.quickBtnLabel}>Live Chat</Text>
                  </TouchableOpacity>
               </View>

               {/* FAQs */}
               <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
               {faqs.map((faq, i) => (
                  <TouchableOpacity
                     key={i}
                     style={styles.faqCard}
                     onPress={() => setOpenFaq(openFaq === i ? null : i)}
                     activeOpacity={0.85}
                  >
                     <View style={styles.faqHeader}>
                        <Text style={[styles.faqQ, openFaq === i && styles.faqQActive]}>{faq.q}</Text>
                        <Ionicons
                           name={openFaq === i ? 'chevron-up' : 'chevron-down'}
                           size={18}
                           color={openFaq === i ? TEAL : '#aaa'}
                        />
                     </View>
                     {openFaq === i && (
                        <Text style={styles.faqA}>{faq.a}</Text>
                     )}
                  </TouchableOpacity>
               ))}

               {/* Support Ticket */}
               <Text style={styles.sectionTitle}>Raise a Support Ticket</Text>
               <View style={styles.ticketCard}>
                  {submitted ? (
                     <View style={styles.successBox}>
                        <Ionicons name="checkmark-circle" size={36} color="#1D9E75" />
                        <Text style={styles.successTxt}>Ticket submitted!</Text>
                        <Text style={styles.successSub}>We'll respond within 24 hours.</Text>
                        <TouchableOpacity style={styles.newTicketBtn} onPress={() => setSubmitted(false)}>
                           <Text style={styles.newTicketTxt}>Submit another</Text>
                        </TouchableOpacity>
                     </View>
                  ) : (
                     <>
                        <Text style={styles.ticketLabel}>Describe your issue</Text>
                        <TextInput
                           style={styles.ticketInput}
                           value={message}
                           onChangeText={setMessage}
                           multiline
                           numberOfLines={5}
                           placeholder="Explain your issue in detail. Our team will get back to you within 24 hours..."
                           textAlignVertical="top"
                           placeholderTextColor="#bbb"
                        />
                        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                           <Ionicons name="send-outline" size={16} color="#fff" style={{ marginRight: 8 }} />
                           <Text style={styles.submitBtnTxt}>Submit Ticket</Text>
                        </TouchableOpacity>
                     </>
                  )}
               </View>

               <Text style={styles.footerNote}>Support hours: Mon–Fri, 9:00 AM – 6:00 PM IST</Text>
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
   scroll: { padding: 16, paddingBottom: 40 },
   heroCard: { backgroundColor: TEAL, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 20, elevation: 3, shadowColor: TEAL, shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
   heroTitle: { fontSize: 20, fontWeight: '700', color: '#fff', marginTop: 10 },
   heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6, textAlign: 'center' },
   quickRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
   quickBtn: { flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   quickIconBg: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
   quickBtnLabel: { fontSize: 12, fontWeight: '600', color: '#333' },
   sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
   faqCard: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
   faqQ: { flex: 1, fontSize: 14, fontWeight: '600', color: '#333', marginRight: 10, lineHeight: 20 },
   faqQActive: { color: TEAL },
   faqA: { fontSize: 13, color: '#555', marginTop: 10, lineHeight: 20 },
   ticketCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, marginBottom: 20 },
   ticketLabel: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 8 },
   ticketInput: { fontSize: 14, color: '#333', borderWidth: 1, borderColor: '#eee', borderRadius: 12, padding: 12, minHeight: 120, backgroundColor: '#fafafa', lineHeight: 22 },
   submitBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: TEAL, borderRadius: 12, paddingVertical: 14, marginTop: 12, elevation: 2, shadowColor: TEAL, shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   submitBtnTxt: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
   successBox: { alignItems: 'center', paddingVertical: 20 },
   successTxt: { fontSize: 18, fontWeight: '700', color: '#1D9E75', marginTop: 10 },
   successSub: { fontSize: 13, color: '#888', marginTop: 4 },
   newTicketBtn: { marginTop: 16, borderWidth: 1.5, borderColor: TEAL, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 10 },
   newTicketTxt: { color: TEAL, fontWeight: '600', fontSize: 13 },
   footerNote: { textAlign: 'center', fontSize: 12, color: '#aaa' },
});
