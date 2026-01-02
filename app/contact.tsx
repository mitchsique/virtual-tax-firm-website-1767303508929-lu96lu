import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Get Started Today</Text>
          <Text style={styles.heroSubtitle}>
            Ready to simplify your taxes? Let's connect.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📧</Text>
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>contact@yourtaxfirm.com</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📞</Text>
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>Phone</Text>
                <Text style={styles.contactValue}>(555) 123-4567</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>🕐</Text>
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>Business Hours</Text>
                <Text style={styles.contactValue}>Monday-Friday: 9am-6pm EST</Text>
                <Text style={styles.contactValue}>Saturday: 10am-2pm EST</Text>
                <Text style={styles.contactValue}>Sunday: Closed</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>Start Your Tax Return</Text>
          <Text style={styles.paragraph}>
            Ready to get started? Complete our secure online intake form to begin your tax return. You'll provide basic information about your tax situation, and we'll follow up within 24 hours with next steps and pricing.
          </Text>
          <Text style={styles.paragraph}>
            The intake process takes about 10-15 minutes and helps us understand your needs so we can provide accurate service and pricing.
          </Text>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => Linking.openURL('https://placeholder-intake-link.com')}
          >
            <Text style={styles.primaryButtonText}>Secure Online Intake Form</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section} id="consult">
          <Text style={styles.sectionTitle}>Book a Consultation</Text>
          <Text style={styles.paragraph}>
            Not sure if virtual tax preparation is right for you? Schedule a complimentary 15-minute consultation to discuss your situation and learn how we can help.
          </Text>
          <Text style={styles.paragraph}>
            During the consultation, we'll:
          </Text>
          <View style={styles.bulletList}>
            <Text style={styles.bulletItem}>• Answer your questions about our virtual process</Text>
            <Text style={styles.bulletItem}>• Discuss your specific tax situation</Text>
            <Text style={styles.bulletItem}>• Provide preliminary pricing information</Text>
            <Text style={styles.bulletItem}>• Explain what documents you'll need</Text>
          </View>
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => Linking.openURL('https://placeholder-scheduling-link.com')}
          >
            <Text style={styles.secondaryButtonText}>Request a Consultation</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>What to Expect</Text>
          <View style={styles.reassuranceList}>
            <View style={styles.reassuranceItem}>
              <Text style={styles.reassuranceIcon}>🔒</Text>
              <View style={styles.reassuranceContent}>
                <Text style={styles.reassuranceTitle}>Your Information is Secure</Text>
                <Text style={styles.reassuranceText}>
                  We use bank-level encryption and secure portals for all document uploads and communications. Your personal information is protected at every step.
                </Text>
              </View>
            </View>
            <View style={styles.reassuranceItem}>
              <Text style={styles.reassuranceIcon}>⚡</Text>
              <View style={styles.reassuranceContent}>
                <Text style={styles.reassuranceTitle}>Quick Response Time</Text>
                <Text style={styles.reassuranceText}>
                  We respond to all inquiries within 24 hours during business days. During tax season, we're available evenings and weekends for urgent questions.
                </Text>
              </View>
            </View>
            <View style={styles.reassuranceItem}>
              <Text style={styles.reassuranceIcon}>📋</Text>
              <View style={styles.reassuranceContent}>
                <Text style={styles.reassuranceTitle}>What You Should Have Ready</Text>
                <Text style={styles.reassuranceText}>
                  Prior year tax return, income documents (W-2s, 1099s), expense receipts if self-employed, and any other relevant tax documents. We'll provide a detailed checklist after your initial consultation.
                </Text>
              </View>
            </View>
            <View style={styles.reassuranceItem}>
              <Text style={styles.reassuranceIcon}>💬</Text>
              <View style={styles.reassuranceContent}>
                <Text style={styles.reassuranceTitle}>Clear Communication</Text>
                <Text style={styles.reassuranceText}>
                  We'll keep you informed throughout the process and explain everything in plain language. No confusing tax jargon - just clear, straightforward communication.
                </Text>
              </View>
            </View>
            <View style={styles.reassuranceItem}>
              <Text style={styles.reassuranceIcon}>✓</Text>
              <View style={styles.reassuranceContent}>
                <Text style={styles.reassuranceTitle}>No Obligation</Text>
                <Text style={styles.reassuranceText}>
                  Initial consultations are completely free with no obligation to proceed. We'll provide pricing upfront and won't begin work until you approve.
                </Text>
              </View>
            </View>
          </View>
        </View>

        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  hero: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#dbeafe',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 60,
  },
  graySection: {
    backgroundColor: '#f9fafb',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  contactInfo: {
    gap: 24,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  contactIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  contactContent: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
  paragraph: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  bulletList: {
    marginVertical: 16,
  },
  bulletItem: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 28,
  },
  primaryButton: {
    backgroundColor: '#1e40af',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1e40af',
    alignItems: 'center',
    marginTop: 24,
  },
  secondaryButtonText: {
    color: '#1e40af',
    fontSize: 16,
    fontWeight: '600',
  },
  reassuranceList: {
    gap: 32,
  },
  reassuranceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reassuranceIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  reassuranceContent: {
    flex: 1,
  },
  reassuranceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  reassuranceText: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
  },
});