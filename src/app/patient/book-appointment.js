import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
   Alert,
   ScrollView,
   StatusBar,
   StyleSheet,
   Text,
   TouchableOpacity,
   View
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#1A7E8A';
const ACCENT = '#F5C27A';

// Mock data
const DOCTORS = [
   { id: '1', name: 'Dr. Rajesh Kumar', spec: 'Cardiologist', fee: 600, rating: '4.9', initials: 'RK' },
   { id: '2', name: 'Dr. Sunita Rao', spec: 'Dermatologist', fee: 500, rating: '4.8', initials: 'SR' },
];

const DATES = [
   { label: 'Today', date: 'Mon', num: 19, full: '19 Jun 2026' },
   { label: 'Tomorrow', date: 'Tue', num: 20, full: '20 Jun 2026' },
   { label: '', date: 'Wed', num: 21, full: '21 Jun 2026' },
   { label: '', date: 'Thu', num: 22, full: '22 Jun 2026' },
   { label: '', date: 'Fri', num: 23, full: '23 Jun 2026' },
   { label: '', date: 'Sat', num: 24, full: '24 Jun 2026' },
   { label: '', date: 'Sun', num: 25, full: '25 Jun 2026' },
];

const TIME_SLOTS = {
   Morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'],
   Afternoon: ['12:00 PM', '12:30 PM', '01:00 PM', '02:00 PM', '02:30 PM'],
   Evening: ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM'],
};

// Slots that are artificially "booked"
const BOOKED_SLOTS = ['09:30 AM', '12:00 PM', '06:00 PM'];

const CONSULT_MODES = [
   { id: 'video', label: 'Video Call', icon: 'videocam', desc: 'Face-to-face consult', extraFee: 0 },
   { id: 'audio', label: 'Audio Call', icon: 'call', desc: 'Voice consultation', extraFee: -100 },
   { id: 'chat', label: 'Chat', icon: 'chatbubbles', desc: 'Text & image sharing', extraFee: -150 },
];

const PATIENTS = [
   { id: 'self', name: 'Rahul Sharma', relation: 'Self', age: '28 Yrs' },
   { id: 'f1', name: 'Kiran Sharma', relation: 'Spouse', age: '27 Yrs' },
   { id: 'f2', name: 'Aarav Sharma', relation: 'Child', age: '4 Yrs' },
];

const STEPS = ['Doctor', 'Date & Time', 'Patient & Mode', 'Summary'];

export default function BookAppointmentScreen() {
   const router = useRouter();
   const params = useLocalSearchParams();
   const insets = useSafeAreaInsets();

   // Wizard step
   const [step, setStep] = useState(0);

   // Selections
   const [selectedDoc, setSelectedDoc] = useState(params.docId ? DOCTORS.find(d => d.id === params.docId) || DOCTORS[0] : DOCTORS[0]);
   const [selectedDate, setSelectedDate] = useState(DATES[0]);
   const [selectedSlot, setSelectedSlot] = useState(null);
   const [selectedMode, setSelectedMode] = useState(CONSULT_MODES[0]);
   const [selectedPatient, setSelectedPatient] = useState(PATIENTS[0]);
   const [isBooked, setIsBooked] = useState(false);

   const totalFee = selectedDoc.fee + selectedMode.extraFee;

   const goNext = () => {
      if (step === 1 && !selectedSlot) {
         Alert.alert('Select Time', 'Please select a time slot to continue.');
         return;
      }
      if (step < STEPS.length - 1) setStep(step + 1);
   };

   const goBack = () => {
      if (step > 0) setStep(step - 1);
      else router.back();
   };

   const confirmBooking = () => {
      setIsBooked(true);
   };

   // ─── Step Progress ──────────────────────────────────────────
   const renderProgress = () => (
      <View style={styles.progressBar}>
         {STEPS.map((s, i) => (
            <React.Fragment key={s}>
               <View style={styles.progressStep}>
                  <View style={[
                     styles.progressDot,
                     i <= step && styles.progressDotActive,
                     i < step && styles.progressDotDone,
                  ]}>
                     {i < step
                        ? <Ionicons name="checkmark" size={12} color="#fff" />
                        : <Text style={[styles.progressNum, i <= step && styles.progressNumActive]}>{i + 1}</Text>
                     }
                  </View>
                  <Text style={[styles.progressLabel, i === step && styles.progressLabelActive]}>{s}</Text>
               </View>
               {i < STEPS.length - 1 && (
                  <View style={[styles.progressLine, i < step && styles.progressLineDone]} />
               )}
            </React.Fragment>
         ))}
      </View>
   );

   // ─── Success Screen ──────────────────────────────────────────
   if (isBooked) {
      return (
         <SafeAreaView style={styles.safe}>
            <View style={styles.successContainer}>
               <View style={styles.successIcon}>
                  <Ionicons name="checkmark-circle" size={80} color="#1D9E75" />
               </View>
               <Text style={styles.successTitle}>Appointment Booked!</Text>
               <Text style={styles.successSub}>Your appointment has been confirmed</Text>

               <View style={styles.successCard}>
                  <View style={styles.successRow}>
                     <Ionicons name="person-outline" size={16} color="#666" style={{ marginRight: 8 }} />
                     <Text style={styles.successLabel}>Doctor</Text>
                     <Text style={styles.successVal}>{selectedDoc.name}</Text>
                  </View>
                  <View style={styles.successRow}>
                     <Ionicons name="calendar-outline" size={16} color="#666" style={{ marginRight: 8 }} />
                     <Text style={styles.successLabel}>Date</Text>
                     <Text style={styles.successVal}>{selectedDate.full}</Text>
                  </View>
                  <View style={styles.successRow}>
                     <Ionicons name="time-outline" size={16} color="#666" style={{ marginRight: 8 }} />
                     <Text style={styles.successLabel}>Time</Text>
                     <Text style={styles.successVal}>{selectedSlot}</Text>
                  </View>
                  <View style={styles.successRow}>
                     <Ionicons name={selectedMode.icon} size={16} color="#666" style={{ marginRight: 8 }} />
                     <Text style={styles.successLabel}>Mode</Text>
                     <Text style={styles.successVal}>{selectedMode.label}</Text>
                  </View>
                  <View style={[styles.successRow, { borderBottomWidth: 0 }]}>
                     <Ionicons name="card-outline" size={16} color="#666" style={{ marginRight: 8 }} />
                     <Text style={styles.successLabel}>Amount Paid</Text>
                     <Text style={[styles.successVal, { color: TEAL, fontWeight: 'bold' }]}>₹{totalFee}</Text>
                  </View>
               </View>

               <TouchableOpacity
                  style={styles.successBtn}
                  onPress={() => router.replace('/patient/dashboard')}
               >
                  <Text style={styles.successBtnTxt}>Back to Home</Text>
               </TouchableOpacity>
               <TouchableOpacity
                  style={styles.successBtnOutline}
                  onPress={() => router.replace('/patient/appointments')}
               >
                  <Text style={styles.successBtnOutlineTxt}>View My Appointments</Text>
               </TouchableOpacity>
            </View>
         </SafeAreaView>
      );
   }

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         {/* Top bar */}
         <View style={styles.topBar}>
            <TouchableOpacity onPress={goBack} style={styles.backBtn}>
               <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
            </TouchableOpacity>
            <Text style={styles.barTitle}>Book Appointment</Text>
            <View style={{ width: 40 }} />
         </View>

         {/* Step Progress */}
         {renderProgress()}

         <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

            {/* ── STEP 0: Choose Doctor ── */}
            {step === 0 && (
               <View>
                  <Text style={styles.stepHeading}>Select Doctor</Text>
                  <Text style={styles.stepSub}>Choose a doctor for your consultation</Text>

                  {DOCTORS.map(doc => {
                     const isSel = selectedDoc.id === doc.id;
                     return (
                        <TouchableOpacity
                           key={doc.id}
                           style={[styles.docCard, isSel && styles.docCardActive]}
                           onPress={() => setSelectedDoc(doc)}
                        >
                           <View style={[styles.docInitialBg, isSel && styles.docInitialBgActive]}>
                              <Text style={[styles.docInitialTxt, isSel && styles.docInitialTxtActive]}>
                                 {doc.initials}
                              </Text>
                           </View>
                           <View style={{ flex: 1, marginLeft: 12 }}>
                              <Text style={[styles.docName, isSel && styles.docNameActive]}>{doc.name}</Text>
                              <Text style={styles.docSpec}>{doc.spec}</Text>
                              <View style={styles.docMeta}>
                                 <Ionicons name="star" size={12} color="#F5C27A" />
                                 <Text style={styles.docMetaTxt}>{doc.rating}  ·  ₹{doc.fee} fee</Text>
                              </View>
                           </View>
                           <View style={[styles.radioOuter, isSel && styles.radioOuterActive]}>
                              {isSel && <View style={styles.radioInner} />}
                           </View>
                        </TouchableOpacity>
                     );
                  })}
               </View>
            )}

            {/* ── STEP 1: Date & Time ── */}
            {step === 1 && (
               <View>
                  <Text style={styles.stepHeading}>Choose Date & Time</Text>
                  <Text style={styles.stepSub}>Select a convenient slot for your consultation</Text>

                  {/* Date strip */}
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateStrip}>
                     {DATES.map(d => {
                        const isSel = selectedDate.full === d.full;
                        return (
                           <TouchableOpacity
                              key={d.full}
                              style={[styles.dateCard, isSel && styles.dateCardActive]}
                              onPress={() => { setSelectedDate(d); setSelectedSlot(null); }}
                           >
                              {d.label ? (
                                 <Text style={[styles.dateLabelTxt, isSel && styles.dateLabelTxtActive]}>{d.label}</Text>
                              ) : <View style={{ height: 16 }} />}
                              <Text style={[styles.dateDay, isSel && styles.dateDayActive]}>{d.date}</Text>
                              <Text style={[styles.dateNum, isSel && styles.dateNumActive]}>{d.num}</Text>
                           </TouchableOpacity>
                        );
                     })}
                  </ScrollView>

                  {/* Time slots */}
                  {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                     <View key={period} style={styles.slotSection}>
                        <View style={styles.slotPeriodHeader}>
                           <Ionicons
                              name={period === 'Morning' ? 'sunny-outline' : period === 'Afternoon' ? 'partly-sunny-outline' : 'moon-outline'}
                              size={16}
                              color="#666"
                              style={{ marginRight: 6 }}
                           />
                           <Text style={styles.slotPeriodTxt}>{period}</Text>
                        </View>
                        <View style={styles.slotGrid}>
                           {slots.map(slot => {
                              const isBooked = BOOKED_SLOTS.includes(slot);
                              const isSel = selectedSlot === slot;
                              return (
                                 <TouchableOpacity
                                    key={slot}
                                    style={[
                                       styles.slotChip,
                                       isBooked && styles.slotChipBooked,
                                       isSel && styles.slotChipActive,
                                    ]}
                                    disabled={isBooked}
                                    onPress={() => setSelectedSlot(slot)}
                                 >
                                    <Text style={[
                                       styles.slotChipTxt,
                                       isBooked && styles.slotChipTxtBooked,
                                       isSel && styles.slotChipTxtActive,
                                    ]}>
                                       {slot}
                                    </Text>
                                 </TouchableOpacity>
                              );
                           })}
                        </View>
                     </View>
                  ))}

                  {/* Legend */}
                  <View style={styles.legend}>
                     <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: '#fff', borderColor: '#ddd', borderWidth: 1 }]} />
                        <Text style={styles.legendTxt}>Available</Text>
                     </View>
                     <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: TEAL }]} />
                        <Text style={styles.legendTxt}>Selected</Text>
                     </View>
                     <View style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: '#f0f0f0', borderColor: '#eee', borderWidth: 1 }]} />
                        <Text style={styles.legendTxt}>Booked</Text>
                     </View>
                  </View>
               </View>
            )}

            {/* ── STEP 2: Patient & Mode ── */}
            {step === 2 && (
               <View>
                  <Text style={styles.stepHeading}>Patient & Consultation Mode</Text>
                  <Text style={styles.stepSub}>Who is this appointment for?</Text>

                  {/* Patient Selector */}
                  <View style={styles.cardGroup}>
                     {PATIENTS.map(p => {
                        const isSel = selectedPatient.id === p.id;
                        return (
                           <TouchableOpacity
                              key={p.id}
                              style={[styles.patientRow, isSel && styles.patientRowActive]}
                              onPress={() => setSelectedPatient(p)}
                           >
                              <View style={styles.patientAvatar}>
                                 <Text style={styles.patientAvatarTxt}>{p.name[0]}</Text>
                              </View>
                              <View style={{ flex: 1, marginLeft: 10 }}>
                                 <Text style={[styles.patientName, isSel && styles.patientNameActive]}>{p.name}</Text>
                                 <Text style={styles.patientMeta}>{p.relation} · {p.age}</Text>
                              </View>
                              <View style={[styles.radioOuter, isSel && styles.radioOuterActive]}>
                                 {isSel && <View style={styles.radioInner} />}
                              </View>
                           </TouchableOpacity>
                        );
                     })}
                  </View>

                  <Text style={[styles.stepSub, { marginTop: 20, marginBottom: 10 }]}>Consultation Mode</Text>
                  {CONSULT_MODES.map(m => {
                     const isSel = selectedMode.id === m.id;
                     return (
                        <TouchableOpacity
                           key={m.id}
                           style={[styles.modeCard, isSel && styles.modeCardActive]}
                           onPress={() => setSelectedMode(m)}
                        >
                           <View style={[styles.modeIcon, isSel && styles.modeIconActive]}>
                              <Ionicons name={m.icon} size={22} color={isSel ? '#fff' : TEAL} />
                           </View>
                           <View style={{ flex: 1, marginLeft: 12 }}>
                              <Text style={[styles.modeLabel, isSel && styles.modeLabelActive]}>{m.label}</Text>
                              <Text style={styles.modeDesc}>{m.desc}</Text>
                           </View>
                           <View style={styles.modeFeeBadge}>
                              <Text style={[styles.modeFeeTxt, isSel && styles.modeFeeTxtActive]}>
                                 {m.extraFee === 0 ? 'Standard' : `₹${m.extraFee}`}
                              </Text>
                           </View>
                           <View style={[styles.radioOuter, isSel && styles.radioOuterActive, { marginLeft: 10 }]}>
                              {isSel && <View style={styles.radioInner} />}
                           </View>
                        </TouchableOpacity>
                     );
                  })}
               </View>
            )}

            {/* ── STEP 3: Summary ── */}
            {step === 3 && (
               <View>
                  <Text style={styles.stepHeading}>Booking Summary</Text>
                  <Text style={styles.stepSub}>Review before confirming your appointment</Text>

                  {/* Summary Card */}
                  <View style={styles.summaryCard}>
                     <View style={styles.summaryDocHeader}>
                        <View style={styles.summaryDocAvatar}>
                           <Text style={styles.summaryDocAvatarTxt}>{selectedDoc.initials}</Text>
                        </View>
                        <View>
                           <Text style={styles.summaryDocName}>{selectedDoc.name}</Text>
                           <Text style={styles.summaryDocSpec}>{selectedDoc.spec}</Text>
                        </View>
                     </View>

                     <View style={styles.summaryDivider} />

                     {[
                        { label: 'For Patient', val: selectedPatient.name, sub: selectedPatient.relation },
                        { label: 'Date', val: selectedDate.full },
                        { label: 'Time', val: selectedSlot },
                        { label: 'Mode', val: selectedMode.label },
                     ].map(r => (
                        <View key={r.label} style={styles.summaryRow}>
                           <Text style={styles.summaryLabel}>{r.label}</Text>
                           <View style={styles.summaryValWrap}>
                              <Text style={styles.summaryVal}>{r.val}</Text>
                              {r.sub && <Text style={styles.summaryValSub}> ({r.sub})</Text>}
                           </View>
                        </View>
                     ))}
                  </View>

                  {/* Fee breakdown */}
                  <View style={styles.feeCard}>
                     <Text style={styles.feeTitle}>Fee Breakdown</Text>
                     <View style={styles.feeRow}>
                        <Text style={styles.feeLbl}>Consultation Fee</Text>
                        <Text style={styles.feeAmt}>₹{selectedDoc.fee}</Text>
                     </View>
                     <View style={styles.feeRow}>
                        <Text style={styles.feeLbl}>Mode Adjustment</Text>
                        <Text style={[styles.feeAmt, selectedMode.extraFee < 0 && { color: '#1D9E75' }]}>
                           {selectedMode.extraFee === 0 ? '—' : `₹${selectedMode.extraFee}`}
                        </Text>
                     </View>
                     <View style={styles.feeRow}>
                        <Text style={styles.feeLbl}>Platform Fee</Text>
                        <Text style={styles.feeAmt}>₹0</Text>
                     </View>
                     <View style={[styles.feeRow, styles.feeTotalRow]}>
                        <Text style={styles.feeTotalLbl}>Total Payable</Text>
                        <Text style={styles.feeTotalAmt}>₹{totalFee}</Text>
                     </View>
                  </View>

                  {/* Payment Methods */}
                  <Text style={styles.stepSub}>Pay via</Text>
                  <View style={styles.payMethods}>
                     {[
                        { icon: 'qr-code-outline', label: 'UPI / QR Code' },
                        { icon: 'card-outline', label: 'Card' },
                        { icon: 'wallet-outline', label: 'Net Banking' },
                     ].map((pm, i) => (
                        <View key={i} style={styles.payChip}>
                           <Ionicons name={pm.icon} size={16} color={TEAL} style={{ marginRight: 5 }} />
                           <Text style={styles.payChipTxt}>{pm.label}</Text>
                        </View>
                     ))}
                  </View>

                  <TouchableOpacity style={styles.confirmBtn} onPress={confirmBooking}>
                     <Ionicons name="lock-closed" size={16} color="#fff" style={{ marginRight: 8 }} />
                     <Text style={styles.confirmBtnTxt}>Pay ₹{totalFee} & Confirm</Text>
                  </TouchableOpacity>

                  <Text style={styles.refundHint}>
                     Free cancellation up to 2 hours before appointment. Refund in 3–5 business days.
                  </Text>
               </View>
            )}
         </ScrollView>

         {/* Bottom Action Bar */}
         {step < 3 && (
           <View
               style={[
                  styles.bottomBar,
                  {
                     paddingBottom: Math.max(insets.bottom, 16),
                  },
               ]}
               >
               {step > 0 && (
                  <TouchableOpacity style={styles.prevBtn} onPress={goBack}>
                     <Ionicons name="arrow-back" size={18} color={TEAL} style={{ marginRight: 6 }} />
                     <Text style={styles.prevBtnTxt}>Back</Text>
                  </TouchableOpacity>
               )}
               <TouchableOpacity style={[styles.nextBtn, step === 0 && { flex: 1 }]} onPress={goNext}>
                  <Text style={styles.nextBtnTxt}>
                     {step === 2 ? 'Review Summary' : 'Continue'}
                  </Text>
                  <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 6 }} />
               </TouchableOpacity>
            </View>
         )}
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
   backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   barTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },

   // Progress
   progressBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
   progressStep: { alignItems: 'center', flex: 1 },
   progressDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
   progressDotActive: { backgroundColor: '#E8F5F7', borderWidth: 2, borderColor: TEAL },
   progressDotDone: { backgroundColor: TEAL, borderColor: TEAL },
   progressNum: { fontSize: 11, fontWeight: '700', color: '#aaa' },
   progressNumActive: { color: TEAL },
   progressLabel: { fontSize: 10, color: '#aaa', fontWeight: '600' },
   progressLabelActive: { color: TEAL },
   progressLine: { flex: 1, height: 2, backgroundColor: '#eee', marginBottom: 18, marginHorizontal: 2 },
   progressLineDone: { backgroundColor: TEAL },

   scroll: { padding: 16, paddingBottom: 100 },
   stepHeading: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 4 },
   stepSub: { fontSize: 13, color: '#666', marginBottom: 18, lineHeight: 19 },

   // Doctor Step
   docCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: '#f0f0f0', elevation: 1 },
   docCardActive: { borderColor: TEAL, backgroundColor: '#F0FAFA' },
   docInitialBg: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   docInitialBgActive: { backgroundColor: TEAL },
   docInitialTxt: { fontSize: 16, fontWeight: 'bold', color: TEAL },
   docInitialTxtActive: { color: '#fff' },
   docName: { fontSize: 15, fontWeight: 'bold', color: '#1a1a1a' },
   docNameActive: { color: TEAL },
   docSpec: { fontSize: 12, color: '#666', marginTop: 2 },
   docMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
   docMetaTxt: { fontSize: 12, color: '#888', fontWeight: '500', marginLeft: 4 },
   radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
   radioOuterActive: { borderColor: TEAL },
   radioInner: { width: 11, height: 11, borderRadius: 6, backgroundColor: TEAL },

   // Date Strip
   dateStrip: { paddingVertical: 4, paddingHorizontal: 2, gap: 8, marginBottom: 20 },
   dateCard: { alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#f0f0f0', minWidth: 60 },
   dateCardActive: { backgroundColor: TEAL, borderColor: TEAL },
   dateLabelTxt: { fontSize: 10, color: '#1D9E75', fontWeight: '700', marginBottom: 4 },
   dateLabelTxtActive: { color: '#CBEBE3' },
   dateDay: { fontSize: 12, color: '#888', fontWeight: '600' },
   dateDayActive: { color: '#CBEBE3' },
   dateNum: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a', marginTop: 2 },
   dateNumActive: { color: '#fff' },

   // Time Slots
   slotSection: { marginBottom: 18 },
   slotPeriodHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
   slotPeriodTxt: { fontSize: 13, fontWeight: '700', color: '#555' },
   slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
   slotChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#eee' },
   slotChipActive: { borderColor: TEAL, backgroundColor: '#E8F5F7' },
   slotChipBooked: { backgroundColor: '#f5f5f5', borderColor: '#eee' },
   slotChipTxt: { fontSize: 13, fontWeight: '600', color: '#333' },
   slotChipTxtActive: { color: TEAL },
   slotChipTxtBooked: { color: '#bbb' },

   legend: { flexDirection: 'row', gap: 16, marginTop: 8, justifyContent: 'center' },
   legendItem: { flexDirection: 'row', alignItems: 'center' },
   legendDot: { width: 12, height: 12, borderRadius: 6, marginRight: 5 },
   legendTxt: { fontSize: 11, color: '#888' },

   // Patient & Mode Step
   cardGroup: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#f0f0f0', backgroundColor: '#fff', marginBottom: 16, elevation: 1 },
   patientRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
   patientRowActive: { backgroundColor: '#F0FAFA' },
   patientAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   patientAvatarTxt: { fontSize: 14, fontWeight: 'bold', color: TEAL },
   patientName: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
   patientNameActive: { color: TEAL },
   patientMeta: { fontSize: 12, color: '#888', marginTop: 2 },
   modeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1.5, borderColor: '#f0f0f0', elevation: 1 },
   modeCardActive: { borderColor: TEAL, backgroundColor: '#F0FAFA' },
   modeIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center' },
   modeIconActive: { backgroundColor: TEAL },
   modeLabel: { fontSize: 14, fontWeight: 'bold', color: '#1a1a1a' },
   modeLabelActive: { color: TEAL },
   modeDesc: { fontSize: 12, color: '#888', marginTop: 2 },
   modeFeeBadge: { backgroundColor: '#f0f2f5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
   modeFeeTxt: { fontSize: 11, fontWeight: '700', color: '#555' },
   modeFeeTxtActive: { color: TEAL },

   // Summary Step
   summaryCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: '#f0f0f0', elevation: 1 },
   summaryDocHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
   summaryDocAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#E8F5F7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
   summaryDocAvatarTxt: { fontSize: 16, fontWeight: 'bold', color: TEAL },
   summaryDocName: { fontSize: 15, fontWeight: 'bold', color: '#1a1a1a' },
   summaryDocSpec: { fontSize: 12, color: '#666', marginTop: 2 },
   summaryDivider: { height: 1, backgroundColor: '#f5f5f5', marginBottom: 14 },
   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
   summaryLabel: { fontSize: 13, color: '#888', fontWeight: '500' },
   summaryValWrap: { flexDirection: 'row', alignItems: 'center' },
   summaryVal: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
   summaryValSub: { fontSize: 11, color: '#888' },

   feeCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: '#f0f0f0', elevation: 1 },
   feeTitle: { fontSize: 14, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
   feeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
   feeLbl: { fontSize: 13, color: '#666' },
   feeAmt: { fontSize: 13, fontWeight: '600', color: '#333' },
   feeTotalRow: { borderBottomWidth: 0, paddingTop: 12, marginTop: 4 },
   feeTotalLbl: { fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
   feeTotalAmt: { fontSize: 18, fontWeight: 'bold', color: TEAL },

   payMethods: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 20, marginTop: 8 },
   payChip: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: '#fff' },
   payChipTxt: { fontSize: 12, color: '#555', fontWeight: '600' },

   confirmBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, elevation: 2, marginBottom: 12 },
   confirmBtnTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
   refundHint: { textAlign: 'center', fontSize: 11, color: '#999', lineHeight: 16 },

   // Bottom bar
   bottomBar: { flexDirection: 'row', gap: 10, padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0', position: 'absolute', bottom: 0, left: 0, right: 0 },
   prevBtn: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: TEAL, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 12 },
   prevBtnTxt: { fontSize: 14, fontWeight: 'bold', color: TEAL },
   nextBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 12, paddingVertical: 14 },
   nextBtnTxt: { color: '#fff', fontSize: 14, fontWeight: 'bold' },

   // Success
   successContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f8fbfc' },
   successIcon: { marginBottom: 20 },
   successTitle: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 6 },
   successSub: { fontSize: 14, color: '#666', marginBottom: 28 },
   successCard: { width: '100%', backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#f0f0f0', marginBottom: 28, elevation: 2 },
   successRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
   successLabel: { fontSize: 13, color: '#888', flex: 1 },
   successVal: { fontSize: 13, fontWeight: '700', color: '#1a1a1a' },
   successBtn: { width: '100%', backgroundColor: TEAL, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
   successBtnTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
   successBtnOutline: { width: '100%', borderWidth: 1.5, borderColor: TEAL, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
   successBtnOutlineTxt: { color: TEAL, fontSize: 14, fontWeight: 'bold' },
});
