import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen({ onComplete }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const isValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    email.trim().includes('@') &&
    phone.trim().length >= 7;

  const handleNext = async () => {
    if (!isValid) return;
    try {
      await AsyncStorage.multiSet([
        ['firstName', firstName.trim()],
        ['lastName', lastName.trim()],
        ['email', email.trim()],
        ['phone', phone.trim()],
        ['isOnboarded', 'true'],
      ]);
      onComplete();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🍋</Text>
          <Text style={styles.logoText}>Little Lemon</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Welcome!</Text>
          <Text style={styles.heroSubtitle}>
            Please enter your details to get started with Little Lemon.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <Text style={styles.label}>First Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            placeholderTextColor="#aaa"
          />

          <Text style={styles.label}>Last Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            placeholderTextColor="#aaa"
          />

          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#aaa"
          />

          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor="#aaa"
          />

          <TouchableOpacity
            style={[styles.btn, !isValid && styles.btnDisabled]}
            onPress={handleNext}
            disabled={!isValid}
            activeOpacity={0.8}
          >
            <Text style={[styles.btnText, !isValid && styles.btnTextDisabled]}>
              Next →
            </Text>
          </TouchableOpacity>

          {!isValid && (
            <Text style={styles.hint}>* Please fill in all fields to continue</Text>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#495E57',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 54,
    paddingBottom: 18,
    gap: 10,
  },
  logo: {
    fontSize: 32,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#F4CE14',
    letterSpacing: 1,
  },
  hero: {
    backgroundColor: '#495E57',
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  heroTitle: {
    fontSize: 38,
    fontWeight: '800',
    color: '#F4CE14',
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 15,
    color: '#eee',
    lineHeight: 22,
  },
  form: {
    padding: 24,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#495E57',
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
    marginTop: 4,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fafafa',
    marginBottom: 14,
  },
  btn: {
    backgroundColor: '#495E57',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  btnDisabled: {
    backgroundColor: '#ccc',
  },
  btnText: {
    color: '#F4CE14',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  btnTextDisabled: {
    color: '#999',
  },
  hint: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: 12,
    marginTop: 10,
  },
});
