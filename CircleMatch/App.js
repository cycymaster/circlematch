import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!showSignup) {
    return (
      <View style={styles.container}>
        <View style={styles.welcomeContent}>
          <View style={styles.logoMark}>
            <Text style={styles.logoSymbol}>◎</Text>
          </View>
          <Text style={styles.logo}>CircleMatch</Text>
          <Text style={styles.tagline}>Meet through people you trust</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.82}
          style={styles.button}
          onPress={() => setShowSignup(true)}
        >
          <Text style={styles.buttonText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.formHeader}>
        <Text style={styles.formLogo}>◎ CircleMatch</Text>
        <Text style={styles.formTagline}>Create your account</Text>
      </View>
      <View>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#6b6b8a"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#6b6b8a"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>
      <TouchableOpacity activeOpacity={0.82} style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    justifyContent: 'center',
    padding: 24,
  },
  welcomeContent: {
    alignItems: 'center',
    marginBottom: 64,
  },
  logoMark: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#1a1a26',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2d2d42',
  },
  logoSymbol: {
    color: '#7c6af7',
    fontSize: 56,
    lineHeight: 62,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#7c6af7',
    textAlign: 'center',
    marginBottom: 8,
  },
  tagline: {
    maxWidth: 280,
    fontSize: 18,
    color: '#6b6b8a',
    textAlign: 'center',
    lineHeight: 26,
  },
  formHeader: {
    marginBottom: 48,
  },
  formLogo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#7c6af7',
    textAlign: 'center',
    marginBottom: 8,
  },
  formTagline: {
    fontSize: 16,
    color: '#6b6b8a',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1a1a26',
    color: '#e8e8f0',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#7c6af7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
