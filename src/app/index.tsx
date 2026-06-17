import { View, Image, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function Index() {
	const { isLoading, token, role, doctorStatus } = useAuth();

	if (isLoading) {
		return (
			<View style={styles.container}>
				<Image source={require('../../assets/playstore-icon-512.png')} style={styles.logo} />
				<Text style={styles.title}>Apna Doctor</Text>
				<Text style={styles.subtitle}>Your Health, Our Priority</Text>
				<ActivityIndicator style={{ marginTop: 24 }} />
			</View>
		);
	}

	if (!token || role === null) return <Redirect href="/auth/role-selection" />;
	if (role === 'PATIENT') return <Redirect href="/patient/dashboard" />;
	if (role === 'DOCTOR' && doctorStatus === 'PENDING') return <Redirect href="/doctor/pending" />;
	if (role === 'DOCTOR' && doctorStatus === 'REJECTED') return <Redirect href="/doctor/registration" />;
	if (role === 'DOCTOR' && doctorStatus === 'APPROVED') return <Redirect href="/doctor/dashboard" />;

	return null;
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#E6F4FE', justifyContent: 'center', alignItems: 'center' },
	logo: { width: 220, height: 220, resizeMode: 'contain' },
	title: { fontSize: 32, fontWeight: 'bold', marginTop: 20 },
	subtitle: { fontSize: 16, marginTop: 10, color: '#666' },
});