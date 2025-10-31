import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, SafeAreaView, StatusBar, TextInput, Alert } from 'react-native';
import { Code, Home, Sparkles, Zap, Brain, CheckCircle, FileCode, TrendingUp, AlertCircle, Send, Download, Upload } from 'lucide-react-native';

const API_URL = 'https://aethria-backend.onrender.com';
const USER_EMAIL = 'satyamranatc@gmail.com';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [codeInput, setCodeInput] = useState('');
  const [explanation, setExplanation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const explainCode = async () => {
    if (!codeInput.trim()) {
      setError('Please enter some code to explain');
      return;
    }

    setLoading(true);
    setError(null);
    setExplanation(null);

    try {
      const response = await fetch(
        `${API_URL}/explain-code?code=${encodeURIComponent(codeInput)}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch explanation');
      }

      const data = await response.json();
      
      // Handle the nested data structure
      let parsedData = data.data || data.response || data;
      
      // If it's still a string, parse it
      if (typeof parsedData === 'string') {
        parsedData = JSON.parse(parsedData.replace(/```json\s*/g, '').replace(/```\s*/g, ''));
      }
      
      setExplanation(parsedData);
    } catch (err) {
      console.error('Error explaining code:', err);
      setError(err.message || 'Failed to explain code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sendToVsCode = async () => {
    if (!codeInput.trim()) {
      Alert.alert('Error', 'Please enter some code first!');
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch(`${API_URL}/upload-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: USER_EMAIL,
          code: codeInput,
          language: 'javascript',
        }),
      });

      if (response.ok) {
        Alert.alert('Success', '✅ Code sent to VS Code successfully!');
      } else {
        throw new Error('Failed to send code');
      }
    } catch (err) {
      Alert.alert('Error', '❌ ' + (err.message || 'Failed to send code'));
    } finally {
      setIsSending(false);
    }
  };

  const fetchFromVsCode = async () => {
    setIsFetching(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_URL}/get-solution?email=${encodeURIComponent(USER_EMAIL)}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch code');
      }

      const data = await response.json();

      if (data.code) {
        setCodeInput(data.code);
        Alert.alert('Success', '✅ Code fetched from VS Code!');
      } else {
        Alert.alert('Warning', '⚠️ No code found in VS Code. Make sure you saved your solution!');
      }
    } catch (err) {
      Alert.alert('Error', '❌ ' + (err.message || 'Failed to fetch code'));
    } finally {
      setIsFetching(false);
    }
  };

  const clearAll = () => {
    setCodeInput('');
    setExplanation(null);
    setError(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <View style={styles.container}>
        {currentTab === 'home' ? (
          <HomeScreen />
        ) : (
          <ExplainScreen 
            codeInput={codeInput}
            setCodeInput={setCodeInput}
            explanation={explanation}
            loading={loading}
            error={error}
            explainCode={explainCode}
            clearAll={clearAll}
            sendToVsCode={sendToVsCode}
            fetchFromVsCode={fetchFromVsCode}
            isFetching={isFetching}
            isSending={isSending}
          />
        )}
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, currentTab === 'home' && styles.navItemActive]}
          onPress={() => setCurrentTab('home')}
        >
          <Home size={24} color={currentTab === 'home' ? '#4F46E5' : '#9CA3AF'} />
          <Text style={[styles.navText, currentTab === 'home' && styles.navTextActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, currentTab === 'explain' && styles.navItemActive]}
          onPress={() => setCurrentTab('explain')}
        >
          <Sparkles size={24} color={currentTab === 'explain' ? '#4F46E5' : '#9CA3AF'} />
          <Text style={[styles.navText, currentTab === 'explain' && styles.navTextActive]}>Explain</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function HomeScreen() {
  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Code size={32} color="#fff" />
          </View>
        </View>
        
        <Text style={styles.heroTitle}>
          Meet <Text style={styles.brandText}>Aethria</Text>
        </Text>
        
        <Text style={styles.heroSubtitle}>
          Your intelligent coding mentor. Debug, explore, and understand code with the wisdom of AI.
        </Text>

        <View style={styles.featuresList}>
          <FeatureItem text="AI-Powered Intelligence" />
          <FeatureItem text="Instant Code Explanation" />
          <FeatureItem text="VS Code Integration" />
          <FeatureItem text="Smart Debugging" />
        </View>
      </View>

      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Choose Aethria?</Text>
        
        <FeatureCard 
          icon={Brain}
          title="AI-Driven Understanding"
          description="Aethria understands context, patterns, and explains complex concepts simply."
          color="#6366F1"
        />
        
        <FeatureCard 
          icon={Zap}
          title="Instant Solutions"
          description="Get immediate explanations and solutions. Spot issues you might miss."
          color="#F59E0B"
        />
        
        <FeatureCard 
          icon={Code}
          title="VS Code Integration"
          description="Seamlessly sync your code between VS Code and Aethria for better workflow."
          color="#8B5CF6"
        />
      </View>

      <View style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Ready to code smarter?</Text>
        <Text style={styles.ctaSubtitle}>
          Start explaining your code with AI assistance
        </Text>
      </View>
    </ScrollView>
  );
}

function ExplainScreen({ 
  codeInput, 
  setCodeInput, 
  explanation, 
  loading, 
  error, 
  explainCode, 
  clearAll,
  sendToVsCode,
  fetchFromVsCode,
  isFetching,
  isSending
}) {
  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.explainContainer}>
        <View style={styles.explainHeader}>
          <Sparkles size={28} color="#4F46E5" />
          <Text style={styles.explainTitle}>Code Explainer</Text>
        </View>
        
        <Text style={styles.explainSubtitle}>
          Paste your code, fetch from VS Code, or write directly below
        </Text>

        {/* Email Badge */}
        <View style={styles.emailBadge}>
          <Text style={styles.emailText}>📧 {USER_EMAIL}</Text>
        </View>

        {/* VS Code Integration Buttons */}
        <View style={styles.vsCodeButtons}>
          <TouchableOpacity 
            style={[styles.vsCodeButton, styles.vsCodeButtonPrimary]}
            onPress={fetchFromVsCode}
            disabled={isFetching}
          >
            {isFetching ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Download size={18} color="#fff" />
                <Text style={styles.vsCodeButtonText}>Fetch from VS Code</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.vsCodeButton, styles.vsCodeButtonSecondary]}
            onPress={sendToVsCode}
            disabled={isSending || !codeInput.trim()}
          >
            {isSending ? (
              <ActivityIndicator color="#4F46E5" size="small" />
            ) : (
              <>
                <Upload size={18} color="#4F46E5" />
                <Text style={styles.vsCodeButtonSecondaryText}>Send to VS Code</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Code Input Area */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Your Code</Text>
          <TextInput
            style={styles.codeInput}
            multiline
            placeholder="Paste your code here or fetch from VS Code...

Example:
function add(a, b) {
  return a + b;
}"
            placeholderTextColor="#9CA3AF"
            value={codeInput}
            onChangeText={setCodeInput}
            textAlignVertical="top"
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity 
            style={[styles.button, styles.buttonPrimary, loading && styles.buttonDisabled]}
            onPress={explainCode}
            disabled={loading || !codeInput.trim()}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Sparkles size={20} color="#fff" />
                <Text style={styles.buttonText}>Explain Code</Text>
              </>
            )}
          </TouchableOpacity>

          {(codeInput || explanation) && (
            <TouchableOpacity 
              style={[styles.button, styles.buttonSecondary]}
              onPress={clearAll}
            >
              <Text style={styles.buttonSecondaryText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <AlertCircle size={20} color="#EF4444" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Explanation Result */}
        {explanation && (
          <View style={styles.resultContainer}>
            <View style={styles.resultHeader}>
              <CheckCircle size={20} color="#10B981" />
              <Text style={styles.resultTitle}>Explanation</Text>
            </View>

            {/* Main Explanation */}
            <View style={styles.explanationCard}>
              <Text style={styles.explanationText}>{explanation.explanation}</Text>
            </View>

            {/* Code Metrics */}
            <View style={styles.metricsContainer}>
              <Text style={styles.metricsTitle}>Code Metrics</Text>
              <View style={styles.metricsGrid}>
                <MetricItem 
                  icon={FileCode} 
                  label="Lines" 
                  value={explanation.numberOfLines || 0} 
                />
                <MetricItem 
                  icon={Code} 
                  label="Functions" 
                  value={explanation.numberOfFunctions || 0} 
                />
                <MetricItem 
                  icon={TrendingUp} 
                  label="Variables" 
                  value={explanation.numberOfVariables || 0} 
                />
                <MetricItem 
                  icon={Brain} 
                  label="Comments" 
                  value={explanation.numberOfComments || 0} 
                />
              </View>

              {explanation.numberOfClasses !== undefined && (
                <View style={styles.additionalMetrics}>
                  <Text style={styles.metricDetail}>
                    Classes: <Text style={styles.metricValue}>{explanation.numberOfClasses}</Text>
                  </Text>
                  <Text style={styles.metricDetail}>
                    Imports: <Text style={styles.metricValue}>{explanation.numberOfImports || 0}</Text>
                  </Text>
                </View>
              )}
            </View>

            {/* Original Code Display */}
            {explanation.code && (
              <View style={styles.codeDisplayContainer}>
                <Text style={styles.codeDisplayLabel}>Your Code:</Text>
                <View style={styles.codeBlock}>
                  <Text style={styles.codeText}>{explanation.code}</Text>
                </View>
              </View>
            )}
          </View>
        )}

        {/* Placeholder when no data */}
        {!explanation && !loading && !error && (
          <View style={styles.placeholderContainer}>
            <Code size={48} color="#D1D5DB" />
            <Text style={styles.placeholderText}>
              Paste your code, fetch from VS Code, or write directly above and press "Explain Code" to get AI-powered insights
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

function MetricItem({ icon: Icon, label, value }) {
  return (
    <View style={styles.metricItem}>
      <Icon size={20} color="#4F46E5" />
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricNumber}>{value}</Text>
    </View>
  );
}

function FeatureItem({ text }) {
  return (
    <View style={styles.featureItem}>
      <CheckCircle size={16} color="#10B981" />
      <Text style={styles.featureItemText}>{text}</Text>
    </View>
  );
}

function FeatureCard({ icon: Icon, title, description, color }) {
  return (
    <View style={styles.featureCard}>
      <View style={[styles.featureIcon, { backgroundColor: color }]}>
        <Icon size={24} color="#fff" />
      </View>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  
  // Hero Styles
  hero: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 32,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
    textAlign: 'center',
  },
  brandText: {
    color: '#4F46E5',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  featuresList: {
    gap: 12,
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureItemText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },

  // Features Section
  featuresSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureContent: {
    flex: 1,
    gap: 6,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },

  // CTA Section
  ctaSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    backgroundColor: '#EEF2FF',
    marginTop: 16,
    marginBottom: 20,
    marginHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  ctaSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },

  // Explain Screen
  explainContainer: {
    padding: 20,
  },
  explainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  explainTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  explainSubtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 16,
    lineHeight: 22,
  },

  // Email Badge
  emailBadge: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  emailText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
  },

  // VS Code Buttons
  vsCodeButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  vsCodeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  vsCodeButtonPrimary: {
    backgroundColor: '#8B5CF6',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  vsCodeButtonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#4F46E5',
  },
  vsCodeButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  vsCodeButtonSecondaryText: {
    color: '#4F46E5',
    fontSize: 13,
    fontWeight: '600',
  },

  // Input Styles
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  codeInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    padding: 16,
    fontSize: 14,
    fontFamily: 'monospace',
    color: '#1F2937',
    minHeight: 150,
    maxHeight: 300,
  },

  // Button Styles
  buttonGroup: {
    gap: 12,
    marginBottom: 20,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonPrimary: {
    backgroundColor: '#4F46E5',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonSecondary: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondaryText: {
    color: '#4B5563',
    fontSize: 16,
    fontWeight: '600',
  },

  // Error Styles
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  errorText: {
    flex: 1,
    color: '#991B1B',
    fontSize: 14,
    lineHeight: 20,
  },
  
  // Result Styles
  resultContainer: {
    marginTop: 8,
    gap: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },

  // Explanation Card
  explanationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  explanationText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 24,
  },

  // Metrics Styles
  metricsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  metricsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    minWidth: '47%',
    gap: 6,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4F46E5',
  },
  additionalMetrics: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 8,
  },
  metricDetail: {
    fontSize: 14,
    color: '#6B7280',
  },
  metricValue: {
    fontWeight: '700',
    color: '#111827',
  },

  // Code Display
  codeDisplayContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  codeDisplayLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  codeBlock: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  codeText: {
    fontFamily: 'monospace',
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 20,
  },

  // Placeholder
  placeholderContainer: {
    marginTop: 48,
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
  },
  placeholderText: {
    fontSize: 15,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 22,
  },

  // Bottom Navigation
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 8,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  navItemActive: {
    // Active state handled by icon and text color
  },
  navText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  navTextActive: {
    color: '#4F46E5',
    fontWeight: '600',
  },
});