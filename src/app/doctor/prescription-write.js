import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
   Alert,
   KeyboardAvoidingView,
   Modal,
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

const MEDICINE_SUGGESTIONS = [
   'Metoprolol 25mg', 'Aspirin 75mg', 'Atorvastatin 10mg',
   'Amlodipine 5mg', 'Ramipril 5mg', 'Digoxin 0.25mg',
];

export default function PrescriptionWriteScreen() {
   const router = useRouter();
   const params = useLocalSearchParams();

   const [patientName, setPatientName] = useState(params.patientName || '');
   const [diagnosis, setDiagnosis] = useState(params.diagnosis || '');
   const [notes, setNotes] = useState('');
   const [followUp, setFollowUp] = useState('');

   useEffect(() => {
      if (params.patientName) {
         setPatientName(params.patientName);
      }
      if (params.diagnosis) {
         setDiagnosis(params.diagnosis);
      }
   }, [params.patientName, params.diagnosis]);

   const [medicines, setMedicines] = useState([
      { id: '1', name: '', dosage: '', duration: '', frequency: 'Once daily', instructions: '' },
   ]);

   const [showSuggestions, setShowSuggestions] = useState(false);
   const [activeMedIdx, setActiveMedIdx] = useState(null);
   const [previewModal, setPreviewModal] = useState(false);

   const frequencies = ['Once daily', 'Twice daily', 'Thrice daily', 'Every 6 hours', 'As needed'];

   const addMedicine = () => {
      setMedicines(prev => [
         ...prev,
         { id: Date.now().toString(), name: '', dosage: '', duration: '', frequency: 'Once daily', instructions: '' }
      ]);
   };

   const removeMedicine = (id) => {
      if (medicines.length === 1) return;
      setMedicines(prev => prev.filter(m => m.id !== id));
   };

   const updateMed = (id, field, value) => {
      setMedicines(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
   };

   const handleSend = () => {
      if (!patientName.trim() || !diagnosis.trim()) {
         Alert.alert('Validation', 'Patient name and diagnosis are required.');
         return;
      }
      if (medicines.some(m => !m.name.trim())) {
         Alert.alert('Validation', 'Please fill in all medicine names.');
         return;
      }
      Alert.alert(
         'Prescription Sent',
         `Prescription for ${patientName} has been sent and saved to their records.`,
         [{ text: 'OK', onPress: () => router.back() }]
      );
   };

   return (
      <SafeAreaView style={styles.safe}>
         <StatusBar barStyle="dark-content" backgroundColor="#fff" />
         <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
            {/* Top Bar */}
            <View style={styles.topBar}>
               <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                  <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
               </TouchableOpacity>
               <Text style={styles.barTitle}>Write Prescription</Text>
               <TouchableOpacity style={styles.previewBtn} onPress={() => setPreviewModal(true)}>
                  <Ionicons name="eye-outline" size={20} color={TEAL} />
               </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
               {/* Doctor Card */}
               <View style={styles.doctorCard}>
                  <MaterialCommunityIcons name="prescription" size={20} color={TEAL} />
                  <View style={{ marginLeft: 10 }}>
                     <Text style={styles.doctorCardName}>Dr. Rajesh Kumar</Text>
                     <Text style={styles.doctorCardSpec}>Cardiologist · MBBS, MD · Reg# DL-2014-4587</Text>
                  </View>
               </View>

               {/* Patient & Diagnosis */}
               <Text style={styles.groupLabel}>Patient Information</Text>
               <View style={styles.groupBg}>
                  <Text style={styles.label}>Patient Name</Text>
                  <TextInput
                     style={styles.input}
                     value={patientName}
                     onChangeText={setPatientName}
                     placeholder="Enter patient name"
                  />
                  <Text style={styles.label}>Diagnosis / Chief Complaint</Text>
                  <TextInput
                     style={[styles.input, { borderBottomWidth: 0 }]}
                     value={diagnosis}
                     onChangeText={setDiagnosis}
                     placeholder="e.g. Hypertension, chest pain follow-up"
                  />
               </View>

               {/* Medicines */}
               <View style={styles.sectionHeaderRow}>
                  <Text style={styles.groupLabel}>Medicines</Text>
                  <TouchableOpacity style={styles.addMedBtn} onPress={addMedicine}>
                     <Ionicons name="add" size={16} color={TEAL} />
                     <Text style={styles.addMedTxt}>Add</Text>
                  </TouchableOpacity>
               </View>

               {medicines.map((med, idx) => (
                  <View key={med.id} style={styles.medCard}>
                     <View style={styles.medCardHeader}>
                        <View style={styles.medNum}>
                           <Text style={styles.medNumTxt}>{idx + 1}</Text>
                        </View>
                        <Text style={styles.medCardTitle}>Medicine {idx + 1}</Text>
                        {medicines.length > 1 && (
                           <TouchableOpacity onPress={() => removeMedicine(med.id)} style={styles.removeBtn}>
                              <Ionicons name="trash-outline" size={17} color="#E24B4A" />
                           </TouchableOpacity>
                        )}
                     </View>

                     <Text style={styles.label}>Medicine Name</Text>
                     <TextInput
                        style={styles.input}
                        value={med.name}
                        onChangeText={(v) => {
                           updateMed(med.id, 'name', v);
                           setActiveMedIdx(idx);
                           setShowSuggestions(v.length > 0);
                        }}
                        placeholder="e.g. Metoprolol 25mg"
                     />
                     {showSuggestions && activeMedIdx === idx && (
                        <View style={styles.suggestionsBox}>
                           {MEDICINE_SUGGESTIONS.filter(s =>
                              s.toLowerCase().includes(med.name.toLowerCase())
                           ).map(s => (
                              <TouchableOpacity
                                 key={s}
                                 style={styles.suggestionItem}
                                 onPress={() => {
                                    updateMed(med.id, 'name', s);
                                    setShowSuggestions(false);
                                 }}
                              >
                                 <Ionicons name="medical-outline" size={13} color={TEAL} style={{ marginRight: 6 }} />
                                 <Text style={styles.suggestionTxt}>{s}</Text>
                              </TouchableOpacity>
                           ))}
                        </View>
                     )}

                     <View style={styles.twoCol}>
                        <View style={{ flex: 1 }}>
                           <Text style={styles.label}>Dosage</Text>
                           <TextInput
                              style={styles.input}
                              value={med.dosage}
                              onChangeText={(v) => updateMed(med.id, 'dosage', v)}
                              placeholder="e.g. 1 tablet"
                           />
                        </View>
                        <View style={{ flex: 1, marginLeft: 12 }}>
                           <Text style={styles.label}>Duration</Text>
                           <TextInput
                              style={styles.input}
                              value={med.duration}
                              onChangeText={(v) => updateMed(med.id, 'duration', v)}
                              placeholder="e.g. 30 days"
                           />
                        </View>
                     </View>

                     <Text style={styles.label}>Frequency</Text>
                     <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
                        <View style={styles.freqRow}>
                           {frequencies.map(f => (
                              <TouchableOpacity
                                 key={f}
                                 style={[styles.freqChip, med.frequency === f && styles.freqChipActive]}
                                 onPress={() => updateMed(med.id, 'frequency', f)}
                              >
                                 <Text style={[styles.freqTxt, med.frequency === f && styles.freqTxtActive]}>{f}</Text>
                              </TouchableOpacity>
                           ))}
                        </View>
                     </ScrollView>

                     <Text style={styles.label}>Special Instructions</Text>
                     <TextInput
                        style={[styles.input, { borderBottomWidth: 0 }]}
                        value={med.instructions}
                        onChangeText={(v) => updateMed(med.id, 'instructions', v)}
                        placeholder="e.g. Take after meals"
                     />
                  </View>
               ))}

               {/* Notes & Follow-Up */}
               <Text style={styles.groupLabel}>Additional Notes</Text>
               <View style={styles.groupBg}>
                  <Text style={styles.label}>Doctor's Notes</Text>
                  <TextInput
                     style={styles.textArea}
                     value={notes}
                     onChangeText={setNotes}
                     multiline
                     numberOfLines={3}
                     placeholder="Clinical observations, advice, lifestyle changes..."
                  />
                  <Text style={[styles.label, { marginTop: 8 }]}>Follow-Up Date</Text>
                  <TextInput
                     style={[styles.input, { borderBottomWidth: 0 }]}
                     value={followUp}
                     onChangeText={setFollowUp}
                     placeholder="e.g. After 2 weeks / 10 Jul 2026"
                  />
               </View>

               <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                  <Ionicons name="send-outline" size={18} color="#fff" style={{ marginRight: 8 }} />
                  <Text style={styles.sendBtnTxt}>Send Prescription</Text>
               </TouchableOpacity>
            </ScrollView>
         </KeyboardAvoidingView>

         {/* Preview Modal */}
         <Modal visible={previewModal} transparent animationType="slide" onRequestClose={() => setPreviewModal(false)}>
            <View style={styles.previewOverlay}>
               <SafeAreaView edges={['bottom']} style={styles.previewSheet}>
                  <View style={styles.modalHandle} />
                  <Text style={styles.previewTitle}>Prescription Preview</Text>
                  <ScrollView showsVerticalScrollIndicator={false}>
                     <View style={styles.previewHeader}>
                        <Text style={styles.previewDoc}>Dr. Rajesh Kumar</Text>
                        <Text style={styles.previewSpec}>Cardiologist · MBBS, MD</Text>
                        <Text style={styles.previewDate}>Date: {new Date().toLocaleDateString('en-IN')}</Text>
                     </View>
                     <View style={styles.previewDivider} />
                     <Text style={styles.previewLabel}>Patient</Text>
                     <Text style={styles.previewValue}>{patientName || '—'}</Text>
                     <Text style={styles.previewLabel}>Diagnosis</Text>
                     <Text style={styles.previewValue}>{diagnosis || '—'}</Text>
                     <View style={styles.previewDivider} />
                     <Text style={styles.previewLabel}>Medicines</Text>
                     {medicines.map((m, i) => (
                        <View key={m.id} style={styles.previewMedRow}>
                           <Text style={styles.previewMedName}>{i + 1}. {m.name || '—'}</Text>
                           <Text style={styles.previewMedDetail}>
                              {[m.dosage, m.frequency, m.duration].filter(Boolean).join(' · ') || '—'}
                           </Text>
                           {m.instructions ? <Text style={styles.previewMedInstr}>Note: {m.instructions}</Text> : null}
                        </View>
                     ))}
                     {notes ? (
                        <>
                           <View style={styles.previewDivider} />
                           <Text style={styles.previewLabel}>Doctor's Notes</Text>
                           <Text style={styles.previewValue}>{notes}</Text>
                        </>
                     ) : null}
                     {followUp ? (
                        <>
                           <Text style={styles.previewLabel}>Follow-Up</Text>
                           <Text style={styles.previewValue}>{followUp}</Text>
                        </>
                     ) : null}
                  </ScrollView>
                  <TouchableOpacity style={styles.closePrevBtn} onPress={() => setPreviewModal(false)}>
                     <Text style={styles.closePrevTxt}>Close Preview</Text>
                  </TouchableOpacity>
               </SafeAreaView>
            </View>
         </Modal>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#f8fbfc' },
   topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
   backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   barTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
   previewBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
   scroll: { padding: 16, paddingBottom: 40 },
   doctorCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5F7', borderRadius: 14, padding: 14, marginBottom: 4 },
   doctorCardName: { fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
   doctorCardSpec: { fontSize: 11, color: '#555', marginTop: 2 },
   groupLabel: { fontSize: 12, fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 16, marginBottom: 8, marginLeft: 4 },
   sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 8 },
   addMedBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#E8F5F7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
   addMedTxt: { fontSize: 13, fontWeight: '700', color: TEAL },
   groupBg: { backgroundColor: '#fff', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#f0f0f0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   label: { fontSize: 12, fontWeight: '600', color: '#888', marginTop: 10, marginBottom: 4 },
   input: { fontSize: 14, color: '#1a1a1a', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
   textArea: { fontSize: 14, color: '#1a1a1a', minHeight: 80, textAlignVertical: 'top', lineHeight: 22 },
   twoCol: { flexDirection: 'row' },
   medCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1.5, borderColor: '#E8F5F7', elevation: 2, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
   medCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
   medNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
   medNumTxt: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
   medCardTitle: { flex: 1, fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
   removeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
   suggestionsBox: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e0e0e0', marginVertical: 4, elevation: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
   suggestionItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f5f5f5' },
   suggestionTxt: { fontSize: 13, color: '#333' },
   freqRow: { flexDirection: 'row', gap: 8 },
   freqChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5, borderColor: '#eee', backgroundColor: '#fafafa' },
   freqChipActive: { borderColor: TEAL, backgroundColor: '#E8F5F7' },
   freqTxt: { fontSize: 12, fontWeight: '600', color: '#888' },
   freqTxtActive: { color: TEAL },
   sendBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, marginTop: 20, elevation: 3, shadowColor: TEAL, shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 3 } },
   sendBtnTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
   previewOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
   previewSheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '85%' },
   modalHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e0e0e0', alignSelf: 'center', marginBottom: 16 },
   previewTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 16 },
   previewHeader: { backgroundColor: '#f8fbfc', borderRadius: 12, padding: 14, marginBottom: 12 },
   previewDoc: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
   previewSpec: { fontSize: 12, color: TEAL, marginTop: 2 },
   previewDate: { fontSize: 12, color: '#888', marginTop: 4 },
   previewDivider: { height: 1, backgroundColor: '#eee', marginVertical: 12 },
   previewLabel: { fontSize: 11, fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
   previewValue: { fontSize: 14, color: '#1a1a1a', marginBottom: 8 },
   previewMedRow: { backgroundColor: '#f8fbfc', borderRadius: 10, padding: 10, marginBottom: 8 },
   previewMedName: { fontSize: 14, fontWeight: '700', color: '#1a1a1a' },
   previewMedDetail: { fontSize: 12, color: '#555', marginTop: 2 },
   previewMedInstr: { fontSize: 12, color: '#888', fontStyle: 'italic', marginTop: 2 },
   closePrevBtn: { backgroundColor: TEAL, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
   closePrevTxt: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
