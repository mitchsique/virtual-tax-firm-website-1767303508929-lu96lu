import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Services() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Virtual Tax Services</Text>
          <Text style={styles.heroSubtitle}>
            Comprehensive tax preparation delivered entirely online
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.serviceBlock}>
            <Text style={styles.serviceTitle}>Individual Tax Preparation</Text>
            <Text style={styles.serviceDescription}>
              Complete tax preparation service for W-2 employees, investors, homeowners, and individuals with standard deductions or itemized returns.
            </Text>
            <Text style={styles.serviceSubtitle}>What's Included:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Federal and state tax return preparation</Text>
              <Text style={styles.bulletItem}>• Review of all income sources (W-2, 1099, investment income)</Text>
              <Text style={styles.bulletItem}>• Itemized deductions or standard deduction analysis</Text>
              <Text style={styles.bulletItem}>• Tax credit identification and optimization</Text>
              <Text style={styles.bulletItem}>• E-filing with IRS and state agencies</Text>
            </View>
            <Text style={styles.pricing}>Starting at $XXX</Text>
          </View>

          <View style={styles.serviceBlock}>
            <Text style={styles.serviceTitle}>Self-Employed & Freelancers</Text>
            <Text style={styles.serviceDescription}>
              Specialized service for 1099 contractors, gig workers, freelancers, and side hustles with business income and expenses.
            </Text>
            <Text style={styles.serviceSubtitle}>What's Included:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Schedule C business income and expense reporting</Text>
              <Text style={styles.bulletItem}>• Home office deduction calculation</Text>
              <Text style={styles.bulletItem}>• Quarterly estimated tax payment planning</Text>
              <Text style={styles.bulletItem}>• Self-employment tax optimization</Text>
              <Text style={styles.bulletItem}>• Mileage and vehicle expense tracking</Text>
            </View>
            <Text style={styles.pricing}>Starting at $XXX</Text>
          </View>

          <View style={styles.serviceBlock}>
            <Text style={styles.serviceTitle}>Small Business (LLCs, S-Corps)</Text>
            <Text style={styles.serviceDescription}>
              Full-service tax preparation for small business owners, including multi-member LLCs, S-Corporations, and partnerships.
            </Text>
            <Text style={styles.serviceSubtitle}>What's Included:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Business tax return preparation (1065, 1120-S)</Text>
              <Text style={styles.bulletItem}>• K-1 preparation for owners/partners</Text>
              <Text style={styles.bulletItem}>• Payroll tax review and compliance</Text>
              <Text style={styles.bulletItem}>• Depreciation and asset tracking</Text>
              <Text style={styles.bulletItem}>• Year-round tax planning consultation</Text>
            </View>
            <Text style={styles.pricing}>Starting at $XXX</Text>
          </View>

          <View style={styles.serviceBlock}>
            <Text style={styles.serviceTitle}>Amendments & IRS Notices</Text>
            <Text style={styles.serviceDescription}>
              Assistance with amended returns, IRS correspondence, and resolving tax notices or discrepancies.
            </Text>
            <Text style={styles.serviceSubtitle}>What's Included:</Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Amended return (Form 1040-X) preparation</Text>
              <Text style={styles.bulletItem}>• IRS notice review and response preparation</Text>
              <Text style={styles.bulletItem}>• Documentation gathering and submission</Text>
              <Text style={styles.bulletItem}>• Communication with IRS on your behalf</Text>
              <Text style={styles.bulletItem}>• Resolution strategy and follow-up</Text>
            </View>
            <Text style={styles.pricing}>Starting at $XXX</Text>
          </View>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>Our Process & Guarantees</Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Turnaround Time:</Text> Most individual returns are completed within 3-5 business days after we receive all documents. Business returns typically take 5-7 business days. Rush service available for an additional fee.
          </Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Accuracy Guarantee:</Text> We stand behind our work with a 100% accuracy guarantee. If we make an error, we'll amend your return at no charge and cover any penalties or interest resulting from our mistake.
          </Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Satisfaction Guarantee:</Text> If you're not satisfied with our service, we'll work with you to make it right or provide a full refund before filing.
          </Text>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Year-Round Support:</Text> All clients receive complimentary support for questions related to their return throughout the year, including assistance with IRS notices.
          </Text>
          <Link href="/contact" asChild>
            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaButtonText}>Get Started Today</Text>
            </TouchableOpacity>
          </Link>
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
  serviceBlock: {
    marginBottom: 48,
    paddingBottom: 48,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  serviceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  serviceDescription: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 24,
  },
  serviceSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  bulletList: {
    marginBottom: 24,
  },
  bulletItem: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 28,
  },
  pricing: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  paragraph: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  bold: {
    fontWeight: '600',
  },
  ctaButton: {
    backgroundColor: '#1e40af',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});