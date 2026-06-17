import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';

// One Stack for the whole app. Routes nested inside auth/, patient/, doctor/
// folders are still part of this same stack — folders are just for organizing
// files, they don't create separate navigators by themselves.
export default function RootLayout() {
   return (
      <AuthProvider>
         <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
   );
}