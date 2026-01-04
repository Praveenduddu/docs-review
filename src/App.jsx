import React, { useState } from 'react';
import { jwtDecode } from "jwt-decode";
import { Layout } from './components/Layout';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { ReportView } from './components/ReportView';
import { generateReview } from './lib/gemini';

function App() {
  const [user, setUser] = useState(null);
  const [report, setReport] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleLoginSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      setUser(decoded);
      console.log("Login Success:", decoded);
    } catch (error) {
      console.error("Login Failed: Failed to decode token", error);
    }
  };

  const handleLoginError = () => {
    console.error('Login Failed');
  };

  const handleLogout = () => {
    setUser(null);
    setReport(null);
  };

  const handleFileProcessed = async (processedFile) => {
    setIsProcessing(true);
    try {
      const generatedReport = await generateReview(processedFile);
      setReport(generatedReport);
    } catch (error) {
      console.error("Review Generation Failed:", error);
      alert("Failed to generate report. Please check your API key and try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Layout>
      <Header
        user={user}
        onLoginSuccess={handleLoginSuccess}
        onLoginError={handleLoginError}
        onLogout={handleLogout}
      />

      <div className="max-w-4xl mx-auto">
        {!user ? (
          <div className="text-center py-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Document Reviews
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto">
              Upload your documents (PDF, DOCX, PPTX) and get instant, detailed feedback powered by Gemini 1.5 Flash.
            </p>
            <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 inline-block">
              <p className="text-sm text-gray-500 mb-4">Sign in to get started</p>
              {/* Login button is in header */}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {!report ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Ready to Review</h3>
                <FileUpload
                  onFileProcessed={handleFileProcessed}
                  isProcessing={isProcessing}
                />
              </div>
            ) : (
              <ReportView
                report={report}
                onReset={() => setReport(null)}
              />
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default App;
