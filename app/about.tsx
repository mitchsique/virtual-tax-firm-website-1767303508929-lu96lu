import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>About YourTaxFirm</Text>
          <Text style={styles.heroSubtitle}>
            Professional virtual tax services for individuals and small businesses
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Firm</Text>
          <Text style={styles.paragraph}>
            YourTaxFirm specializes in providing comprehensive virtual tax preparation services to clients across the United States. We understand that modern taxpayers need flexible, convenient solutions that fit their busy schedules and remote lifestyles.
          </Text>
          <Text style={styles.paragraph}>
            Our practice is built entirely around virtual service delivery, which means we've invested in secure technology, streamlined processes, and clear communication methods to ensure your tax preparation experience is smooth, efficient, and completely remote.
          </Text>
          <Text style={styles.paragraph}>
            We serve individuals, self-employed professionals, freelancers, and small business owners who value expertise, transparency, and the convenience of working with a tax professional from anywhere.
          </Text>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>Meet Your Tax Preparer</Text>
          <View style={styles.bioContainer}>
            <View style={styles.imageContainer}>
              <View style={styles.placeholderImage}>
                <Text style={styles.placeholderImageText}>Photo</Text>
              </View>
            </View>
            <Text style={styles.preparerName}>John Smith, CPA/EA</Text>
            <Text style={styles.preparerCredentials}>
              Certified Public Accountant • Enrolled Agent
            </Text>
            <Text style={styles.paragraph}>
              John has over 15 years of experience in tax preparation and planning, specializing in virtual service delivery for the past 8 years. He holds both CPA and EA credentials and stays current with the latest tax law changes through continuing education.
            </Text>
            <Text style={styles.paragraph}>
              Before transitioning to virtual practice, John worked with a regional accounting firm where he prepared returns for hundreds of clients. He discovered that many clients preferred the convenience and efficiency of remote service, which inspired him to build a practice focused entirely on virtual delivery.
            </Text>
            <Text style={styles.paragraph}>
              John is passionate about making tax preparation accessible and understandable. He believes that clear communication and client education are just as important as technical expertise.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Virtual Approach</Text>
          <Text style={styles.paragraph}>
            We've designed our entire practice around providing excellent service remotely. Here's how we communicate and work with clients:
          </Text>
          <View style={styles.approachList}>
            <View style={styles.approachItem}>
              <Text style={styles.approachIcon}>📞</Text>
              <View style={styles.approachContent}>
                <Text style={styles.approachTitle}>Phone Consultations</Text>
                <Text style={styles.approachDescription}>
                  Schedule calls at times that work for you, with flexible availability during tax season
                </Text>
              </View>
            </View>
            <View style={styles.approachItem}>
              <Text style={styles.approachIcon}>💻</Text>
              <View style={styles.approachContent}>
                <Text style={styles.approachTitle}>Video Meetings</Text>
                <Text style={styles.approachDescription}>
                  Review your return together via secure video conference for a more personal touch
                </Text>
              </View>
            </View>
            <View style={styles.approachItem}>
              <Text style={styles.approachIcon}>📧</Text>
              <View style={styles.approachContent}>
                <Text style={styles.approachTitle}>Secure Messaging</Text>
                <Text style={styles.approachDescription}>
                  Ask questions anytime through our encrypted client portal with responses within 24 hours
                </Text>
              </View>
            </View>
            <View style={styles.approachItem}>
              <Text style={styles.approachIcon}>📁</Text>
              <View style={styles.approachContent}>
                <Text style={styles.approachTitle}>Document Upload</Text>
                <Text style={styles.approachDescription}>
                  Upload tax documents securely through our portal - no scanning or mailing required
                </Text>
              </View>
            </View>
          </View>
          <Text style={styles.paragraph}>
            We're committed to client education and responsiveness. You'll never feel like you're just a number - we take time to explain your tax situation, answer questions thoroughly, and ensure you understand your return before filing.
          </Text>
          <Text style={styles.paragraph}>
            Our goal is to make virtual tax preparation as easy and stress-free as possible while maintaining the highest standards of accuracy and professionalism.
          </Text>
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
  paragraph: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  bioContainer: {
    alignItems: 'center',
  },
  imageContainer: {
    marginBottom: 24,
  },
  placeholderImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderImageText: {
    fontSize: 16,
    color: '#6b7280',
  },
  preparerName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  preparerCredentials: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  approachList: {
    gap: 24,
    marginVertical: 24,
  },
  approachItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  approachIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  approachContent: {
    flex: 1,
  },
  approachTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  approachDescription: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
  },
});