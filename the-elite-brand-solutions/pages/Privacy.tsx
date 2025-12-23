
import React from 'react';
import { BRAND_NAME } from '../constants';

const Privacy: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-heading font-black mb-8">PRIVACY POLICY</h1>
        <div className="prose prose-lg text-gray-600 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>At {BRAND_NAME}, we are committed to protecting your personal information and your right to privacy. This privacy policy describes how we collect, use, and protect your data.</p>
          <h2 className="text-2xl font-bold text-gray-900">1. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our services, such as your name, email address, phone number, and company name.</p>
          <h2 className="text-2xl font-bold text-gray-900">2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, improve, and personalize our services, to communicate with you about your inquiries, and for marketing purposes with your consent.</p>
          <h2 className="text-2xl font-bold text-gray-900">3. Data Security</h2>
          <p>We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process.</p>
          <h2 className="text-2xl font-bold text-gray-900">4. Contact Us</h2>
          <p>If you have questions about this policy, you may contact us at elitebrandsolutions@gmail.com.</p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
