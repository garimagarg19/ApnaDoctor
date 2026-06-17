// Mock API layer.
// Replace each function body with a real fetch() call to your backend
// once it's ready. Keeping the function signatures the same means you
// won't have to touch any screen code later — only this file changes.

// Simulates network delay so your loading states actually get exercised.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Step 1: user enters phone number, app asks backend to trigger OTP via MSG91/Twilio
export async function sendOtp(phoneNumber) {
   await delay(800);
   console.log(`[mock] OTP sent to ${phoneNumber}`);
   return { success: true };
}

// Step 2: user enters the OTP they received
// In real life, your backend verifies with MSG91/Twilio and returns a JWT + user record.
export async function verifyOtp(phoneNumber, otp) {
   await delay(800);

   // --- mock logic for testing different flows ---
   // Use these numbers while testing so you can hit every branch:
   //   9990000001 -> existing patient
   //   9990000002 -> existing approved doctor
   //   9990000003 -> existing doctor, still pending approval
   //   anything else -> brand new user, role unknown

   if (otp !== '1234') {
      throw new Error('Invalid OTP');
   }

   if (phoneNumber === '9990000001') {
      return {
         token: 'mock-jwt-patient',
         isNewUser: false,
         role: 'PATIENT',
         profileComplete: true,
      };
   }

   if (phoneNumber === '9990000002') {
      return {
         token: 'mock-jwt-doctor-approved',
         isNewUser: false,
         role: 'DOCTOR',
         doctorStatus: 'APPROVED',
      };
   }

   if (phoneNumber === '9990000003') {
      return {
         token: 'mock-jwt-doctor-pending',
         isNewUser: false,
         role: 'DOCTOR',
         doctorStatus: 'PENDING',
      };
   }

   // brand new phone number — backend doesn't know the role yet
   return {
      token: 'mock-jwt-new-user',
      isNewUser: true,
      role: null,
   };
}

// Called after a new user picks "I'm a Patient" and fills the profile form
export async function completePatientProfile(profileData) {
   await delay(800);
   console.log('[mock] patient profile saved', profileData);
   return { success: true, role: 'PATIENT', profileComplete: true };
}

// Called after a new user picks "I'm a Doctor" and submits registration + documents
export async function submitDoctorRegistration(registrationData) {
   await delay(1000);
   console.log('[mock] doctor registration submitted', registrationData);
   // Real backend would set status to PENDING and notify admin
   return { success: true, role: 'DOCTOR', doctorStatus: 'PENDING' };
}

// Doctor app can poll this (e.g. on app foreground) to see if admin approved them
export async function getDoctorStatus(token) {
   await delay(500);
   // mock: pretend they're still pending unless you hardcode otherwise while testing
   return { doctorStatus: 'PENDING' };
}
