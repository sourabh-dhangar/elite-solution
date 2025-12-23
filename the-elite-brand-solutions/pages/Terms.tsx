
import React from 'react';
import { BRAND_NAME } from '../constants';

const Terms: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-heading font-black mb-8">TERMS & CONDITIONS</h1>
        <div className="prose prose-lg text-gray-600 space-y-6">
          <p>Welcome to {BRAND_NAME}. These terms and conditions outline the rules and regulations for the use of our website and services.</p>
          <h2 className="text-2xl font-bold text-gray-900">1. Acceptance of Terms</h2>
          <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use {BRAND_NAME} if you do not agree to all of the terms and conditions stated on this page.</p>
          <h2 className="text-2xl font-bold text-gray-900">2. Service Agreement</h2>
          <p>Each service provided by {BRAND_NAME} is subject to a specific proposal and agreement signed by both parties. The terms of that agreement will prevail over these general terms.</p>
          <h2 className="text-20 font-bold text-gray-900">3. Intellectual Property</h2>
          <p>Unless otherwise stated, {BRAND_NAME} and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved.</p>
          <h2 className="text-2xl font-bold text-gray-900">4. Limitation of Liability</h2>
          <p>In no event shall {BRAND_NAME} be liable for any indirect, consequential, or special liability arising out of or in any way related to your use of this website.</p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
