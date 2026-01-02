import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Stress-Free Virtual Tax Preparation</Text>
          <Text style={styles.heroSubtitle}>
            Complete your taxes from anywhere with our fully remote service
          </Text>
          <View style={styles.heroCtas}>
            <Link href="/contact" asChild>
              <TouchableOpacity style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>Start Your Return Online</Text>
              </TouchableOpacity>
            </Link>
            <Link href="/contact#consult" asChild>
              <TouchableOpacity style={styles.secondaryButton}>
                <Text style={styles.secondaryButtonText}>Book a 15-Minute Consult</Text>
              </TouchableOpacity>
            </Link>
          </View>
          <View style={styles.trustIndicators}>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>🔒</Text>
              <Text style={styles.trustText}>Secure Portal</Text>
            </View>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>✓</Text>
              <Text style={styles.trustText}>Licensed Preparer</Text>
            </View>
            <View style={styles.trustItem}>
              <Text style={styles.trustIcon}>💻</Text>
              <Text style={styles.trustText}>100% Remote</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How Virtual Tax Prep Works</Text>
          <View style={styles.stepsContainer}>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepTitle}>Schedule</Text>
              <Text style={styles.stepDescription}>
                Book your consultation and choose your preferred communication method
              </Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepTitle}>Upload</Text>
              <Text style={styles.stepDescription}>
                Securely upload your documents through our encrypted portal
              </Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepTitle}>Review</Text>
              <Text style={styles.stepDescription}>
                We prepare your return and review it together via video or phone
              </Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>4</Text>
              </View>
              <Text style={styles.stepTitle}>File</Text>
              <Text style={styles.stepDescription}>
                E-file your return and receive confirmation within 24 hours
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>Why Clients Trust Us</Text>
          <View style={styles.benefitsContainer}>
            <View style={styles.benefit}>
              <Text style={styles.benefitIcon}>✓</Text>
              <Text style={styles.benefitText}>
                Accurate preparation with double-check guarantee
              </Text>
            </View>
            <View style={styles.benefit}>
              <Text style={styles.benefitIcon}>✓</Text>
              <Text style={styles.benefitText}>
                Transparent pricing with no hidden fees
              </Text>
            </View>
            <View style={styles.benefit}>
              <Text style={styles.benefitIcon}>✓</Text>
              <Text style={styles.benefitText}>
                Quick turnaround - most returns completed in 3-5 business days
              </Text>
            </View>
            <View style={styles.benefit}>
              <Text style={styles.benefitIcon}>✓</Text>
              <Text style={styles.benefitText}>
                Year-round support for tax questions and IRS notices
              </Text>
            </View>
          </View>
          <View style={styles.testimonialsContainer}>
            <View style={styles.testimonial}>
              <Text style={styles.testimonialText}>
                "Working virtually made tax season so much easier. Everything was handled professionally and quickly."
              </Text>
              <Text style={styles.testimonialAuthor}>- Jane D., Austin, TX</Text>
            </View>
            <View style={styles.testimonial}>
              <Text style={styles.testimonialText}>
                "As a freelancer, I needed someone who understood my situation. The virtual process was seamless."
              </Text>
              <Text style={styles.testimonialAuthor}>- Michael R., Portland, OR</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Services</Text>
          <View style={styles.servicesContainer}>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceTitle}>Individual Tax Preparation</Text>
              <Text style={styles.serviceDescription}>
                Complete tax preparation for W-2 employees, investors, and homeowners
              </Text>
              <Link href="/services" asChild>
                <TouchableOpacity style={styles.serviceLink}>
                  <Text style={styles.serviceLinkText}>Learn More →</Text>
                </TouchableOpacity>
              </Link>
            </View>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceTitle}>Self-Employed & Freelancers</Text>
              <Text style={styles.serviceDescription}>
                Specialized service for 1099 contractors, gig workers, and side hustles
              </Text>
              <Link href="/services" asChild>
                <TouchableOpacity style={styles.serviceLink}>
                  <Text style={styles.serviceLinkText}>Learn More →</Text>
                </TouchableOpacity>
              </Link>
            </View>
            <View style={styles.serviceCard}>
              <Text style={styles.serviceTitle}>Small Business</Text>
              <Text style={styles.serviceDescription}>
                Full-service tax preparation for LLCs, S-Corps, and partnerships
              </Text>
              <Link href="/services" asChild>
                <TouchableOpacity style={styles.serviceLink}>
                  <Text style={styles.serviceLinkText}>Learn More →</Text>
                </TouchableOpacity>
              </Link>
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
    paddingBottom: 80,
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
    marginBottom: 32,
  },
  heroCtas: {
    width: '100%',
    maxWidth: 400,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#1e40af',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ffffff',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  trustIndicators: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 500,
    marginTop: 40,
  },
  trustItem: {
    alignItems: 'center',
  },
  trustIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  trustText: {
    color: '#dbeafe',
    fontSize: 14,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 60,
  },
  graySection: {
    backgroundColor: '#f9fafb',
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 40,
  },
  stepsContainer: {
    gap: 32,
  },
  step: {
    alignItems: 'center',
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1e40af',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepNumberText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    maxWidth: 400,
  },
  benefitsContainer: {
    gap: 20,
    marginBottom: 40,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  benefitIcon: {
    fontSize: 20,
    color: '#10b981',
    marginRight: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  testimonialsContainer: {
    gap: 24,
  },
  testimonial: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1e40af',
  },
  testimonialText: {
    fontSize: 16,
    color: '#374151',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  testimonialAuthor: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  servicesContainer: {
    gap: 24,
  },
  serviceCard: {
    backgroundColor: '#f9fafb',
    padding: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  serviceTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  serviceDescription: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 16,
  },
  serviceLink: {
    alignSelf: 'flex-start',
  },
  serviceLinkText: {
    fontSize: 16,
    color: '#1e40af',
    fontWeight: '600',
  },
});