import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// This context is the single source of truth for "where is this user in the auth flow".
// RootNavigator reads `authState` below and decides what to render — no screen
// needs to contain navigation logic itself.

const AuthContext = createContext(null);

const STORAGE_KEY = '@apna_doctor_auth';

export function AuthProvider({ children }) {
   const [isLoading, setIsLoading] = useState(true);
   const [token, setToken] = useState(null);
   const [role, setRole] = useState(null); // 'PATIENT' | 'DOCTOR' | null
   const [doctorStatus, setDoctorStatus] = useState(null); // 'PENDING' | 'APPROVED' | 'REJECTED' | null
   const [profileComplete, setProfileComplete] = useState(false);

   // On app launch, check if we already have a saved session
   useEffect(() => {
      (async () => {
         try {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            if (raw) {
               const saved = JSON.parse(raw);
               setToken(saved.token);
               setRole(saved.role);
               setDoctorStatus(saved.doctorStatus);
               setProfileComplete(saved.profileComplete ?? false);
            }
         } catch (e) {
            console.warn('Failed to restore auth state', e);
         } finally {
            setIsLoading(false);
         }
      })();
   }, []);

   // Call this after verifyOtp() succeeds, with whatever the backend returned
   async function signIn({ token, role, doctorStatus, profileComplete }) {
      setToken(token);
      setRole(role ?? null);
      setDoctorStatus(doctorStatus ?? null);
      setProfileComplete(!!profileComplete);

      await AsyncStorage.setItem(
         STORAGE_KEY,
         JSON.stringify({ token, role, doctorStatus, profileComplete })
      );
   }

   // Call this once a brand-new user finishes the patient profile form
   async function setPatientProfileComplete() {
      setRole('PATIENT');
      setProfileComplete(true);
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : {};
      await AsyncStorage.setItem(
         STORAGE_KEY,
         JSON.stringify({ ...saved, role: 'PATIENT', profileComplete: true })
      );
   }

   // Call this once a brand-new user submits doctor registration
   async function setDoctorRegistered() {
      setRole('DOCTOR');
      setDoctorStatus('PENDING');
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : {};
      await AsyncStorage.setItem(
         STORAGE_KEY,
         JSON.stringify({ ...saved, role: 'DOCTOR', doctorStatus: 'PENDING' })
      );
   }

   // Call this if you poll the backend and find the doctor has been approved/rejected
   async function updateDoctorStatus(newStatus) {
      setDoctorStatus(newStatus);
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : {};
      await AsyncStorage.setItem(
         STORAGE_KEY,
         JSON.stringify({ ...saved, doctorStatus: newStatus })
      );
   }

   async function signOut() {
      setToken(null);
      setRole(null);
      setDoctorStatus(null);
      setProfileComplete(false);
      await AsyncStorage.removeItem(STORAGE_KEY);
   }

   const value = {
      isLoading,
      token,
      role,
      doctorStatus,
      profileComplete,
      signIn,
      signOut,
      setPatientProfileComplete,
      setDoctorRegistered,
      updateDoctorStatus,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
   const ctx = useContext(AuthContext);
   if (!ctx) throw new Error('useAuth must be used inside an AuthProvider');
   return ctx;
}
