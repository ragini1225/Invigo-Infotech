import React from 'react';
import { FileText } from 'lucide-react';

const ResumeSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
            <FileText className="h-10 w-10 text-blue-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No resume? No problem.</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Let us help you create and improve your resume your way with our AI-powered resume builder.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI powered resume builder</h3>
              <p className="text-gray-600 text-sm">Create professional resumes with AI assistance</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Resume feedback service</h3>
              <p className="text-gray-600 text-sm">Get expert feedback on your resume</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">ATS friendly templates</h3>
              <p className="text-gray-600 text-sm">Templates that pass ATS screening</p>
            </div>
          </div>

          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors">
            Build my resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;