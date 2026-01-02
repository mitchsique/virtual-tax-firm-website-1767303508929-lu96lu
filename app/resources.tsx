import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Resources() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Header />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Resources & FAQ</Text>
          <Text style={styles.heroSubtitle}>
            Everything you need to know about our virtual tax services
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>How does virtual tax preparation work?</Text>
            <Text style={styles.faqAnswer}>
              Virtual tax preparation allows you to complete your entire tax return remotely. You'll upload documents through our secure portal, communicate with your preparer via phone, video, or messaging, and receive your completed return electronically. No in-person meetings required.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Is virtual tax preparation secure?</Text>
            <Text style={styles.faqAnswer}>
              Yes. We use bank-level encryption for all document uploads and communications. Our secure client portal is protected with multi-factor authentication, and we follow strict data security protocols to protect your personal information.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>How much does tax preparation cost?</Text>
            <Text style={styles.faqAnswer}>
              Pricing varies based on the complexity of your return. Individual returns start at $XXX, self-employed returns start at $XXX, and small business returns start at $XXX. We provide a quote after reviewing your situation and before beginning work.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>What documents do I need to provide?</Text>
            <Text style={styles.faqAnswer}>
              You'll need all income documents (W-2s, 1099s), receipts for deductible expenses, prior year tax return, and any other relevant tax documents. We provide detailed checklists based on your specific situation.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>How long does it take to complete my return?</Text>
            <Text style={styles.faqAnswer}>
              Most individual returns are completed within 3-5 business days after we receive all documents. Business returns typically take 5-7 business days. Rush service is available if you need faster turnaround.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Can you work with clients in any state?</Text>
            <Text style={styles.faqAnswer}>
              Yes, we serve clients throughout the United States. Our virtual model allows us to prepare returns for all 50 states, regardless of where you're located.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>What if I have questions after filing?</Text>
            <Text style={styles.faqAnswer}>
              All clients receive year-round support for questions related to their return. If you receive an IRS notice or have questions about your taxes, we're here to help at no additional charge.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Do you offer payment plans?</Text>
            <Text style={styles.faqAnswer}>
              Yes, we offer flexible payment options including payment plans for larger returns. Payment is due before filing, but we can work with you on a schedule that fits your budget.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>What happens if there's an error on my return?</Text>
            <Text style={styles.faqAnswer}>
              We stand behind our work with a 100% accuracy guarantee. If we make an error, we'll amend your return at no charge and cover any penalties or interest resulting from our mistake.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Can I meet with my preparer by video?</Text>
            <Text style={styles.faqAnswer}>
              Absolutely. We offer video consultations for clients who prefer face-to-face interaction. You can also communicate by phone, email, or secure messaging - whatever works best for you.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>When should I start my tax return?</Text>
            <Text style={styles.faqAnswer}>
              You can start as soon as you have all your tax documents, typically by late January or early February. We recommend not waiting until the deadline to ensure adequate time for preparation and review.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Do you handle tax extensions?</Text>
            <Text style={styles.faqAnswer}>
              Yes, we can file extensions if you need more time to prepare your return. Extensions give you until October 15 to file, though any taxes owed are still due by April 15.
            </Text>
          </View>
        </View>

        <View style={[styles.section, styles.graySection]}>
          <Text style={styles.sectionTitle}>Client Checklists</Text>
          <Text style={styles.paragraph}>
            Download our comprehensive checklists to ensure you have everything needed for your tax return:
          </Text>
          <View style={styles.checklistContainer}>
            <TouchableOpacity style={styles.checklistItem}>
              <Text style={styles.checklistIcon}>📄</Text>
              <View style={styles.checklistContent}>
                <Text style={styles.checklistTitle}>Individual Tax Return Checklist</Text>
                <Text style={styles.checklistDescription}>
                  Complete list of documents needed for W-2 employees and individual filers
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.checklistItem}>
              <Text style={styles.checklistIcon}>📄</Text>
              <View style={styles.checklistContent}>
                <Text style={styles.checklistTitle}>Self-Employed Checklist</Text>
                <Text style={styles.checklistDescription}>
                  Essential documents and records for freelancers and 1099 contractors
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.checklistItem}>
              <Text style={styles.checklistIcon}>📄</Text>
              <View style={styles.checklistContent}>
                <Text style={styles.checklistTitle}>Small Business Checklist</Text>
                <Text style={styles.checklistDescription}>
                  Required documentation for LLC and S-Corp tax returns
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.checklistItem}>
              <Text style={styles.checklistIcon}>📄</Text>
              <View style={styles.checklistContent}>
                <Text style={styles.checklistTitle}>First-Time Client Checklist</Text>
                <Text style={styles.checklistDescription}>
                  Everything you need to get started with our virtual service
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Educational Resources</Text>
          <View style={styles.articlesContainer}>
            <View style={styles.articleCard}>
              <Text style={styles.articleTitle}>What to Do If You Receive a Tax Notice</Text>
              <Text style={styles.articleSummary}>
                Learn how to respond to IRS correspondence and when to seek professional help with tax notices and audits.
              </Text>
              <TouchableOpacity>
                <Text style={styles.articleLink}>Read More →</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.articleCard}>
              <Text style={styles.articleTitle}>Tax Deductions for Self-Employed Professionals</Text>
              <Text style={styles.articleSummary}>
                Discover common tax deductions available to freelancers, contractors, and small business owners.
              </Text>
              <TouchableOpacity>
                <Text style={styles.articleLink}>Read More →</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.articleCard}>
              <Text style={styles.articleTitle}>Understanding Quarterly Estimated Taxes</Text>
              <Text style={styles.articleSummary}>
                A guide to calculating and paying quarterly estimated taxes if you're self-employed or have income without withholding.
              </Text>
              <TouchableOpacity>
                <Text style={styles.articleLink}>Read More →</Text>
              </TouchableOpacity>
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
    marginBottom: 32,
  },
  faqItem: {
    marginBottom: 32,
  },
  faqQuestion: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  faqAnswer: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  paragraph: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 24,
  },
  checklistContainer: {
    gap: 16,
  },
  checklistItem: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  checklistIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  checklistContent: {
    flex: 1,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  checklistDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  articlesContainer: {
    gap: 24,
  },
  articleCard: {
    backgroundColor: '#f9fafb',
    padding: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  articleTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  articleSummary: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
    marginBottom: 16,
  },
  articleLink: {
    fontSize: 16,
    color: '#1e40af',
    fontWeight: '600',
  },
});